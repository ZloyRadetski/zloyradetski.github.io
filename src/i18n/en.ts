import type ru from './ru';

const en: typeof ru = {
  meta: {
    title: 'SKIPI — a free path for every packet',
    description:
      'SKIPI is an open-source cross-platform proxy and tunnel client: VLESS Reality, Hysteria 2, WireGuard, AmneziaWG. Android, Windows, Linux, macOS.',
  },
  nav: { features: 'Features', protocols: 'Protocols', themes: 'Themes', download: 'Download', source: 'Source' },
  hero: {
    eyebrow: 'Open source · Android · Windows · Linux · macOS',
    title: 'A free path\nfor every packet',
    lead: 'SKIPI brings every modern protocol, server chains and smart routing into one fast app. Press the button and watch the network come alive.',
    ctaPrimary: 'Download SKIPI',
    ctaSecondary: 'Explore features',
    off: 'Disconnected',
    on: 'Connected',
    connecting: 'Connecting…',
    hint: 'Press the button',
    chipProto: 'VLESS · Reality',
    chipPing: '48 ms',
    chipRoute: 'Smart routing',
  },
  stats: [
    { value: '7', label: 'protocols' },
    { value: '4', label: 'platforms' },
    { value: '4', label: 'languages' },
    { value: 'GPL-3.0', label: 'open source' },
  ],
  download: {
    title: 'Download SKIPI',
    lead: 'Free, no sign-up. Stable and nightly builds on GitHub.',
    releases: 'All releases on GitHub',
    telegram: 'Telegram channel',
  },
  footer: {
    tagline: 'An open client for proxies and tunnels.',
    license: 'GPL-3.0 license',
    rights: 'Made with love for a free internet.',
  },
};
export default en;
