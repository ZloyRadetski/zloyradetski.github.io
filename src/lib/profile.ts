// Сборка профиля маршрутизации и ссылок SKIPI. Чистые функции: работают в браузере.

export interface ProfileOptions {
  name: string;
  lan: boolean;
  ads: boolean;
  quic: boolean;
  torrent: '' | 'DIRECT' | 'REJECT';
  country: '' | 'ru' | 'cn' | 'ir';
  direct: string;
  proxy: string;
  block: string;
  final: 'PROXY' | 'DIRECT';
}

const DOMAIN = /^(?=.{1,253}$)([\p{L}\p{N}_]([\p{L}\p{N}_-]{0,61}[\p{L}\p{N}_])?\.)*[\p{L}\p{N}-]{2,63}$/u;

function isCidr(value: string): boolean {
  const [ip, bits, extra] = value.split('/');
  if (extra !== undefined) return false;
  if (ip.includes(':')) {
    try { new URL(`http://[${ip}]/`); } catch { return false; }
    return bits === undefined || (/^\d{1,3}$/.test(bits) && +bits <= 128);
  }
  const parts = ip.split('.');
  return parts.length === 4 && parts.every((p) => /^\d{1,3}$/.test(p) && +p <= 255) && (bits === undefined || (/^\d{1,2}$/.test(bits) && +bits <= 32));
}

/** Строка пользователя -> правило; null, если это не домен и не подсеть. Ссылку целиком сокращаем до домена. */
export function toRule(line: string, policy: string): string | null {
  let value = line.trim();
  if (/^https?:\/\//i.test(value)) value = value.replace(/^https?:\/\//i, '').split(/[/?#]/)[0];
  value = value.replace(/^\*?\./, '').replace(/\.$/, '');
  if (isCidr(value)) {
    const v6 = value.includes(':');
    return `IP-CIDR${v6 ? '6' : ''},${value.includes('/') ? value : `${value}/${v6 ? 128 : 32}`},${policy}`;
  }
  // числа с точками - это неверный IP, а не домен
  if (!DOMAIN.test(value) || /^[\d.]+$/.test(value)) return null;
  return `DOMAIN-SUFFIX,${value.toLowerCase()},${policy}`;
}

export function buildProfile(o: ProfileOptions): { text: string; skipped: string[] } {
  const name = o.name.replace(/[\r\n]+/g, ' ').trim() || 'SKIPI';
  const skipped: string[] = [];
  const custom = ([[o.block, 'REJECT'], [o.direct, 'DIRECT'], [o.proxy, 'PROXY']] as const).flatMap(([text, policy]) =>
    text.split(/\r?\n/).filter((l) => l.trim()).flatMap((line) => {
      const rule = toRule(line, policy);
      if (!rule) skipped.push(line.trim());
      return rule ? [rule] : [];
    }),
  );
  const rules = [
    ...(o.lan ? ['GEOIP,private,DIRECT'] : []),
    ...custom,
    ...(o.ads ? ['GEOSITE,category-ads-all,REJECT'] : []),
    ...(o.torrent ? [`PROTOCOL,bittorrent,${o.torrent}`] : []),
    ...(o.quic ? ['AND,((NETWORK,udp),(DST-PORT,443)),REJECT'] : []),
    ...(o.country ? [`DOMAIN-SUFFIX,${o.country},DIRECT`, `GEOIP,${o.country},DIRECT`] : []),
    `FINAL,${o.final}`,
  ];
  const skipi = [`profile-name = ${name}`, ...(o.country ? ['route-domain-strategy = IPIfNonMatch'] : [])];
  return { text: [`# profile-name: ${name}`, '', '[Rule]', ...rules, '', '[SKIPI]', ...skipi, ''].join('\n'), skipped };
}

/** Base64 (URL-safe, без отступов) от UTF-8. */
export function base64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export const profileLink = (text: string) => `skipi://conf/onadd/${base64Url(text)}`;

export function subscriptionLinks(url: string, name: string): { skipi: string; clash: string } | null {
  const value = url.trim();
  if (!/^https?:\/\/[^\s/]+\S*$/i.test(value)) return null;
  try { new URL(value); } catch { return null; }
  const query = name.trim() ? `&name=${encodeURIComponent(name.trim())}` : '';
  return {
    skipi: `skipi://add/${encodeURIComponent(value)}`,
    clash: `clash://install-config?url=${encodeURIComponent(value)}${query}`,
  };
}
