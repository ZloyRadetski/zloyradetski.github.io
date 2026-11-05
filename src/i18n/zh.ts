import type ru from './ru';

const zh: typeof ru = {
  meta: {
    title: 'SKIPI — 为每个数据包开辟自由之路',
    description:
      'SKIPI 是开源的跨平台代理与隧道客户端，支持 VLESS Reality、Hysteria 2、WireGuard、AmneziaWG。支持 Android、Windows、Linux、macOS。',
  },
  nav: { features: '功能', protocols: '协议', themes: '主题', download: '下载', source: '源代码' },
  hero: {
    eyebrow: '开源 · Android · Windows · Linux · macOS',
    title: '为每个数据包\n开辟自由之路',
    lead: 'SKIPI 将所有现代协议、服务器链和智能路由整合到一个快速的应用中。按下按钮，看网络苏醒。',
    ctaPrimary: '下载 SKIPI',
    ctaSecondary: '了解功能',
    off: '未连接',
    on: '已连接',
    connecting: '连接中…',
    hint: '点击按钮',
    chipProto: 'VLESS · Reality',
    chipPing: '48 毫秒',
    chipRoute: '智能路由',
  },
  stats: [
    { value: '7', label: '种协议' },
    { value: '4', label: '个平台' },
    { value: '4', label: '种语言' },
    { value: 'GPL-3.0', label: '开源' },
  ],
  download: {
    title: '下载 SKIPI',
    lead: '免费，无需注册。稳定版与 nightly 版本发布于 GitHub。',
    releases: 'GitHub 全部版本',
    telegram: 'Telegram 频道',
  },
  footer: {
    tagline: '开源的代理与隧道客户端。',
    license: 'GPL-3.0 许可证',
    rights: '为自由的互联网而生。',
  },
};
export default zh;
