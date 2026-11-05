import type ru from './ru';

const zh: typeof ru = {
  meta: {
    title: 'SKIPI - 代理与隧道客户端',
    description:
      'SKIPI 是开源的代理与隧道客户端，支持 VLESS Reality、Hysteria 2、WireGuard、AmneziaWG。服务器链、路由规则，支持 Android、Windows、Linux、macOS。',
  },
  nav: { features: '功能', protocols: '协议', themes: '主题', download: '下载', source: '源代码', docs: '文档' },
  hero: {
    title: '为每个数据包\n开辟自由之路',
    lead: 'VLESS、Hysteria 2、WireGuard 和 AmneziaWG 集于一个应用。服务器可以串成链，规则决定哪些流量走代理。',
    ctaPrimary: '下载 SKIPI',
    ctaSecondary: '看看有什么',
  },
  protocols: {
    title: '七种协议，一个客户端',
    lead: '服务器通过链接或订阅导入，之后无论哪种协议，用法都一样。',
    items: [
      { name: 'VLESS', note: 'Reality、XTLS Vision、TLS' },
      { name: 'VMess', note: 'TCP、WebSocket、gRPC、HTTP/2、mKCP' },
      { name: 'Trojan', note: '基于 TCP、WebSocket、gRPC 的 TLS' },
      { name: 'Shadowsocks', note: 'AEAD 加密与基于 blake3 的 SS-2022' },
      { name: 'Hysteria 2', note: 'UDP 与 QUIC' },
      { name: 'WireGuard', note: '标准 UDP 隧道' },
      { name: 'AmneziaWG', note: '自定义报头与垃圾包，对抗 DPI' },
    ],
    extra: '另支持 SOCKS5、HTTP 以及任意 Xray JSON 配置。',
  },
  chains: {
    title: '服务器链与自动选择',
    lead: '服务器可以串成链，流量依次经过多个节点。分组会自动选择延迟最低的服务器。',
    you: '你',
    hop1: '服务器 A',
    hop2: '服务器 B',
    site: '网站',
    groupTitle: '分组"自动"',
    groupNote: '按延迟选择',
    unit: '毫秒',
  },
  routing: {
    rulesTitle: '规则',
    trafficTitle: '请求',
    lanes: { DIRECT: '直连', PROXY: '走代理', REJECT: '拦截' },
    points: [
      '支持 Shadowrocket (.conf) 格式、域名列表、GeoIP 和 GeoSite。',
      '可视化编辑器，支持 AND 与 OR 规则。',
      '可以导入 v2rayNG 的规则。',
    ],
  },
  showcase: {
    title: '界面一览',
    tags: ['v2rayNG', 'Clash', 'Clash Meta', 'Base64'],
    steps: [
      { title: '服务器与订阅', text: '一条链接即可导入订阅。每台服务器显示延迟，订阅卡片显示流量与到期时间。' },
      { title: '路由规则', text: '每个请求从上到下依次匹配规则列表，命中第一条符合的规则。' },
      { title: '外观', text: '主题和强调色，Android 上还可更换应用图标。点一个颜色：应用会同样换色，这个网站也一起变。' },
      { title: '关于', text: '版本、更新通道和源代码链接。可在设置中切换 stable 与 nightly。' },
    ],
  },
  themes: {
    names: { lime: '青柠', emerald: '翡翠', cyber: '赛博', nordic: '北欧', sunset: '落日', stealth: '隐匿' },
  },
  more: {
    title: '除了连接，还能做什么',
    items: [
      { title: '仅选定的应用', text: '在 Android 上，只有你勾选的应用走代理。' },
      { title: 'TUN 或系统代理', text: '在 Windows、Linux 和 macOS 上，流量通过 TUN 接口或系统代理。可从托盘连接。' },
      { title: '检测', text: '服务器延迟、速度、DNS 泄漏和外网 IP。' },
      { title: '自动化', text: '按网络自动连接，按计划更新订阅和地理数据库。' },
      { title: '本地代理', text: 'SOCKS 和 HTTP 使用各自的端口，各有独立的认证模式。' },
      { title: '备份', text: '备份并恢复你的数据。' },
    ],
  },
  download: {
    title: '下载 SKIPI',
    lead: '免费，无需注册。安装包发布在 GitHub Releases。',
    platforms: { android: 'Android', windows: 'Windows', linux: 'Linux', macos: 'macOS' },
    notes: {
      android: 'Android 7.0 及以上',
      windows: 'TUN 与系统代理',
      linux: 'TUN 与系统代理',
      macos: 'Apple Silicon，安装包暂未签名',
    },
    recommended: '适合你的系统',
    get: '下载',
    channels: 'stable 为经过测试的版本，nightly 为预览版本。',
    releases: 'GitHub 全部版本',
    telegram: 'Telegram 频道',
  },
  docs: {
    metaTitle: 'SKIPI 文档',
    metaDesc: 'SKIPI 的安装与配置指南。',
    title: '文档',
    lead: 'SKIPI 的安装与配置指南。',
    soon: '即将推出',
    menu: '章节',
    overview: '概览',
    home: '返回首页',
    sections: [
      { title: '快速开始', text: '安装与首次连接' },
      { title: '服务器与订阅', text: '通过链接导入，订阅格式' },
      { title: '路由', text: '规则、GeoIP 与 GeoSite、编辑器' },
      { title: '应用', text: 'Android 上的分应用代理' },
      { title: 'Windows、Linux、macOS', text: 'TUN、系统代理、托盘' },
      { title: '本地代理', text: 'SOCKS 与 HTTP，认证' },
      { title: '常见问题', text: '常见故障' },
    ],
  },
  footer: {
    tagline: '开源的代理与隧道客户端。',
    license: 'GPL-3.0 许可证',
    rights: '源代码公开，安装包发布在 GitHub。',
  },
};
export default zh;
