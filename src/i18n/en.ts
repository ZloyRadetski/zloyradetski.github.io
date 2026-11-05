import type ru from './ru';

const en: typeof ru = {
  meta: {
    title: 'SKIPI - a secure client for proxies and tunnels',
    description: 'SKIPI is an open-source client for proxies and tunnels. Links cannot drive the app without your consent, subscriptions are vetted, the source is open. VLESS Reality, Hysteria 2, WireGuard, AmneziaWG. Android, Windows, Linux, macOS.',
  },
  nav: { security: 'security', convenience: 'convenience', protocols: 'protocols', app: 'app', download: 'download', docs: 'docs', source: 'source' },
  hero: {
    title: 'A secure client\nfor proxies and tunnels',
    lead: 'Links cannot drive the app without your consent, subscriptions are vetted, the source is open. Servers are added with one link, and rules work by domain and by app.',
    ctaPrimary: 'Download',
    ctaSecondary: 'How protection works',
  },
  security: {
    label: '~/security',
    title: 'What it protects',
    lead: 'Only what the client does today. No promises of "complete anonymity".',
    rows: [
      { title: 'No IPv6 leaks', text: 'On Android all IPv6 enters the tunnel. When it is turned off, packets are dropped instead of bypassing the VPN.' },
      {
        title: 'Kill switch',
        text: 'On Android, when the network changes the old tunnel closes only once the new one is ready. If recovery fails, traffic is blocked instead of going out directly.',
      },
      {
        title: 'Links do not command the client',
        text: 'Adding servers and configs from a link asks for confirmation. Connect and disconnect by link are off by default.',
      },
      {
        title: 'Subscription vetting',
        text: 'Redirects while fetching a subscription are checked: https is never downgraded to http, and a jump to an internal network is blocked unless you chose that address.',
      },
      { title: 'Foreign Xray configs', text: 'Imported configs lose their api, metrics and reverse sections: they open sockets outside the app.' },
      {
        title: 'Local proxy passwords',
        text: 'SOCKS and HTTP are protected separately: the password is generated, typed by hand, taken from JSON or turned off.',
      },
      { title: 'Checks in the app', text: 'DNS leaks and your external IP are checked from the client itself.' },
      { title: 'Open source', text: 'GPL-3.0. The source is on GitHub, so the behavior can be verified in code.' },
    ],
    tag: 'OK',
  },
  convenience: {
    label: '~/convenience',
    title: 'What saves time',
    items: [
      { title: 'Import with one link', text: 'A server or subscription is added from a link. Subscription formats: v2rayNG, Clash, Clash Meta, Base64.' },
      { title: 'Auto-update', text: 'Subscriptions and geo databases update on a schedule.' },
      { title: 'Groups and chains', text: 'Servers form chains and groups. A group picks the server with the lowest latency on its own.' },
      { title: 'Rules', text: 'Shadowrocket format, GeoIP and GeoSite, a visual editor, AND and OR rules.' },
      { title: 'Only the apps you need', text: 'On Android only the apps you tick go through the proxy.' },
      { title: 'Auto-connect by network', text: 'The connection turns on automatically depending on the network.' },
      { title: 'Desktop', text: 'TUN or system proxy, control from the tray.' },
      { title: 'Backups', text: 'Back up and restore your data.' },
    ],
  },
  protocols: {
    label: '~/protocols',
    title: 'Seven protocols',
    lead: 'Servers are imported from a link or a subscription. After that you work with them the same way, whatever the protocol.',
    items: [
      { name: 'VLESS', note: 'Reality, XTLS Vision, TLS' },
      { name: 'VMess', note: 'TCP, WebSocket, gRPC, HTTP/2, mKCP' },
      { name: 'Trojan', note: 'TLS over TCP, WebSocket, gRPC' },
      { name: 'Shadowsocks', note: 'AEAD ciphers and SS-2022 on blake3' },
      { name: 'Hysteria 2', note: 'UDP and QUIC' },
      { name: 'WireGuard', note: 'A plain UDP tunnel' },
      { name: 'AmneziaWG', note: 'Custom headers and junk packets against DPI' },
    ],
    extra: 'Also SOCKS5, HTTP and arbitrary Xray JSON configs.',
  },
  routing: {
    rulesTitle: 'Rules',
    trafficTitle: 'Requests',
    lanes: { DIRECT: 'Direct', PROXY: 'Via proxy', REJECT: 'Blocked' },
    points: [
      'Shadowrocket (.conf) format, domain lists, GeoIP and GeoSite.',
      'A visual editor, AND and OR rules.',
      'Rules can be imported from v2rayNG.',
    ],
  },
  showcase: {
    label: '~/app',
    title: 'What it looks like',
    tags: ['v2rayNG', 'Clash', 'Clash Meta', 'Base64'],
    steps: [
      { title: 'Servers and subscriptions', text: 'Import a subscription with one link. Each server shows its latency; traffic and expiry are on the subscription card.' },
      { title: 'Routing rules', text: 'Every request is checked against the list from top to bottom and takes the first rule that matches.' },
      { title: 'Appearance', text: 'Themes and accent colors, plus the app icon on Android. Click a color: the app is recolored the same way, and this site with it.' },
      { title: 'About', text: 'Version, update channel and a link to the source. Switch between stable and nightly in settings.' },
    ],
  },
  themes: {
    names: { lime: 'Lime', emerald: 'Emerald', cyber: 'Cyber', nordic: 'Nordic', sunset: 'Sunset', stealth: 'Stealth' },
  },
  download: {
    title: 'Download SKIPI',
    lead: 'Free, no sign-up. Builds are published in GitHub releases.',
    platforms: { android: 'Android', windows: 'Windows', linux: 'Linux', macos: 'macOS' },
    notes: {
      android: 'Android 7.0 and newer',
      windows: 'TUN and system proxy',
      linux: 'TUN and system proxy',
      macos: 'Apple Silicon, build not signed yet',
    },
    recommended: 'For your system',
    get: 'Download',
    channels: 'Stable has tested versions. Nightly has preview builds.',
    releases: 'All releases on GitHub',
    telegram: 'Telegram channel',
  },
  docs: {
    metaTitle: 'SKIPI documentation',
    metaDesc: 'Guides for installing and configuring SKIPI.',
    title: 'Documentation',
    lead: 'Guides for installing and configuring SKIPI.',
    soon: 'Soon',
    menu: 'Sections',
    overview: 'Overview',
    home: 'Home',
    sections: [
      { title: 'Quick start', text: 'Installation and first connection' },
      { title: 'Servers and subscriptions', text: 'Import by link, subscription formats' },
      { title: 'Routing', text: 'Rules, GeoIP and GeoSite, the editor' },
      { title: 'Apps', text: 'Per-app tunneling on Android' },
      { title: 'Windows, Linux, macOS', text: 'TUN, system proxy, tray' },
      { title: 'Local proxy', text: 'SOCKS and HTTP, authentication' },
      { title: 'FAQ', text: 'Common problems' },
    ],
  },
  footer: {
    tagline: 'An open client for proxies and tunnels.',
    license: 'GPL-3.0 license',
    rights: 'The source is open; builds are published on GitHub.',
  },
};
export default en;
