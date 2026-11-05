import type ru from './ru';

const en: typeof ru = {
  meta: {
    title: 'SKIPI — a client for proxies and tunnels',
    description:
      'SKIPI is an open-source client for proxies and tunnels: VLESS Reality, Hysteria 2, WireGuard, AmneziaWG. Server chains, routing rules, Android, Windows, Linux, macOS.',
  },
  nav: { features: 'Features', protocols: 'Protocols', themes: 'Themes', download: 'Download', source: 'Source' },
  hero: {
    eyebrow: 'Open source · Android · Windows · Linux · macOS',
    title: 'A free path\nfor every packet',
    lead: 'VLESS, Hysteria 2, WireGuard and AmneziaWG in one app. Servers form chains, and rules decide which traffic goes through the proxy.',
    ctaPrimary: 'Download SKIPI',
    ctaSecondary: "What's inside",
  },
  protocols: {
    eyebrow: 'Protocols',
    title: 'Seven protocols, one client',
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
  chains: {
    eyebrow: 'Chains and groups',
    title: 'Server after server, and a group does the choosing',
    lead: 'Servers can be chained: traffic passes through several nodes in a row. A group picks the server with the lowest latency on its own.',
    you: 'You',
    hop1: 'Server A',
    hop2: 'Server B',
    site: 'Site',
    groupTitle: 'Group “Auto”',
    groupNote: 'Picks by latency',
    unit: 'ms',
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
    eyebrow: 'In the app',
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
  more: {
    eyebrow: 'More',
    title: 'What it does besides connecting',
    items: [
      { title: 'Selected apps only', text: 'On Android, only the apps you tick go through the proxy.' },
      { title: 'TUN or system proxy', text: 'On Windows, Linux and macOS traffic goes through a TUN interface or the system proxy. Connect from the tray.' },
      { title: 'Checks', text: 'Server latency, speed, DNS leaks and your external IP.' },
      { title: 'Automation', text: 'Auto-connect by network, and scheduled updates of subscriptions and geo databases.' },
      { title: 'Local proxy', text: 'SOCKS and HTTP on their own ports, each with its own auth mode.' },
      { title: 'Backups', text: 'Back up and restore your data.' },
    ],
  },
  download: {
    eyebrow: 'Download',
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
  footer: {
    tagline: 'An open client for proxies and tunnels.',
    license: 'GPL-3.0 license',
    rights: 'The source is open; builds are published on GitHub.',
  },
};
export default en;
