---
title: "订阅"
desc: "SKIPI 如何请求订阅、读取哪些响应头，以及支持哪些正文格式。"
order: 1
---

订阅就是一个普通的 HTTP(S) 地址，服务器通过它返回服务器列表。除列表外，它还可以返回名称、剩余流量、到期时间、更新间隔，甚至现成的路由配置。这些信息都通过响应头传递。下文只介绍 SKIPI 实际读取的内容。

## SKIPI 如何请求订阅

请求方法为 `GET`。默认超时 10 秒，可在设置中调整为 3 到 600 秒。最多允许两次重定向。

### 地址

- 手动粘贴时可以使用 `http://` 和 `https://`。使用普通 HTTP 需要另外确认你了解其中的风险。
- 来自外部（浏览器、即时通讯软件、二维码）的链接，在 Android 上只接受 HTTPS。
- 任何来自外部的链接在添加前都需要确认，对话框会显示主机名。

支持其他客户端的安装链接。它们的主机名为 `install-config` 或 `install-sub`，订阅地址位于 `url` 参数中，名称位于 `name` 参数或片段（`#名称`）中：

```
v2rayng://install-config?url=https%3A%2F%2Fexample.com%2Fsub#我的服务器
clash://install-config?url=https%3A%2F%2Fexample.com%2Fsub
clashmeta://install-config?url=...
flclashx://install-config?url=...
```

SKIPI 自己的链接：

```
skipi://add/https%3A%2F%2Fexample.com%2Fsub
skipi://add/aHR0cHM6Ly9leGFtcGxlLmNvbS9zdWI
```

`skipi://add/` 之后的内容可以是经过 URL 编码的地址，也可以是 Base64。如果里面不是 `http(s)`，而是服务器链接（`vless://...`），则会添加单个服务器。`skipi://import/` 的作用相同。

### 重定向

订阅经常通过第三方控制的链接进入应用，因此会对重定向进行检查：

- 从 `https` 降级到 `http` 会被拒绝；
- 目标不是 `http(s)` 会被拒绝；
- 跳转到其他主机，且地址为 `localhost`、`*.local`、`*.internal` 或私有网络（`10.x`、`127.x`、`169.254.x`、`172.16-31.x`、`192.168.x`、`100.64-127.x`，以及本地 IPv6）会被拒绝；
- 如果主机发生变化，SKIPI 会继续跟随，但不再携带设备标识和 age 密钥（见下文）。

局域网中你自己主机上的订阅，可以在该主机内部重定向。

### User-Agent

默认发送 `SKIPI/<版本>/Android` 或 `SKIPI/<版本>/Desktop`。许多面板会根据客户端返回不同格式，因此可以在设置和每个订阅中选择其他值。现成的选项：

```
clash.meta
FlClash X/v0.4.2 Platform/android
Mihomo/1.19.0
ClashForAndroid/2.5.12
FlClash/0.8.73
Shadowrocket/2.2.48
Surfboard/2.23.0
NekoBoxForAndroid/1.3.9
```

也可以填写自定义字符串。若保留 SKIPI 的值，则会自动替换为最新值。

### 设备请求头

为了让有设备数量限制的面板能区分不同设备，SKIPI 可以在请求中添加：

| 请求头 | 值 |
|---|---|
| `x-client` | `SKIPI` |
| `x-app-version` | 应用版本 |
| `x-device-os` | `Android`，或电脑上的系统名称 |
| `x-ver-os` | 系统版本 |
| `x-device-model` | 手机型号；电脑上为系统架构 |
| `x-hwid` | 安装标识 |
| `X-Device-ID` | 与 `x-hwid` 相同 |

`x-hwid` 不包含明文序列号。在电脑上，它是对机器标识、系统、架构和安装时随机生成的 UUID 计算得到的 HMAC-SHA256，因此没有订阅服务器就无法还原出原始数据。

发送功能可在设置中全局开启，每个订阅还可以选择“跟随设置”“始终”或“从不”。订阅上的明确选择优先于全局设置。重定向到其他主机时不会发送这些请求头。

### age 加密

如果订阅设置了 age 私钥，SKIPI 会在 `X-Age-Public-Key` 请求头中发送对应的公钥。以 `-----BEGIN AGE ENCRYPTED FILE-----` 开头的响应正文会用该密钥解密。其他响应保持原样。没有密钥时不会接受加密的正文。

## 响应头

名称不区分大小写。除 `subscription-userinfo` 外，每个字段都有备用方式：正文中形如 `# 名称: 值` 的一行。响应头优先于该行。如果正文中同名的行出现多次，取第一行。

| 响应头 | 作用 |
|---|---|
| `profile-title` | 订阅名称。备用名称：`subscription-name` |
| `profile-description` | 描述 |
| `announce` | 服务方的简短公告 |
| `announce-url` | 从公告中打开的链接 |
| `support-url` | 支持页面 |
| `support-email` | 支持邮箱 |
| `profile-web-page-url` | 个人中心。备用名称：`homepage` |
| `subscription-userinfo` | 流量与到期时间，见下文 |
| `profile-update-interval` | 更新频率，单位为小时 |
| `autorouting` | 需要应用的路由配置 |
| `routing`、`skipi-config`、`config` | 同上，优先级较低 |

### 值的编码

名称和文本经常包含非 ASCII 字符，而 HTTP 头必须是 ASCII。因此对于 `profile-title`、`subscription-name`、`profile-description` 和 `announce`，SKIPI 接受：

- 纯文本：`profile-title: My VPN`。如果值中含有空格，则原样显示；
- 带前缀的 Base64：`profile-title: base64:5oiR5Lus55qEIFZQTg==`；
- 纯 Base64（包括 URL 安全形式和省略 `=` 的形式），也可能再包一层 URL 编码。

只有解码结果是可读的 UTF-8 时才会采用解码值，否则显示原始字符串。两端的引号会被去除。

### 流量与到期时间

```
subscription-userinfo: upload=1073741824; download=5368709120; total=107374182400; expire=1798675200
```

- `upload`、`download`、`total` 单位为字节；
- `expire` 为 Unix 时间，单位为秒（UTC）；
- 键值对以 `;` 分隔，顺序任意；
- 负数、空值或非数字的值视为“未知”，界面上不会显示。

到期提醒（提前一天、提前一周、到期时）依据 `expire` 生成。

### 更新间隔

```
profile-update-interval: 12
```

大于零的整数小时数。该值会作为自动更新计划使用，直到用户自己修改。应用内自定义的间隔可以是小数，但不得短于 15 分钟。

## 订阅中的路由配置

服务方可以在服务器列表之外附带现成的规则，这样用户就不必手动配置。SKIPI 按以下顺序查找配置：

1. 响应头或 `# autorouting: ...` 行中的 `autorouting`；
2. `routing`，然后是 `skipi-config`，再然后是 `config`，先查响应头，再查 `# ...` 行；
3. 正文中本身就是路由链接或 `http(s)` 地址的任意一行。

值可以是：

| 形式 | 结果 |
|---|---|
| `skipi://conf/onadd/<数据>` | 添加并立即设为活动配置 |
| `skipi://conf/add/<数据>` | 添加但不激活 |
| `skipi://routing/onadd/...`、`skipi://routing/add/...` | 同上 |
| `happ://routing/onadd/<数据>`、`incy://routing/onadd/<数据>` | Happ 与 Incy 格式，会激活 |
| `https://example.com/profile.conf` | 从该地址下载配置并激活 |
| 配置文本本身 | 激活 |

标记可以跟在任何服务商的协议头之后：SKIPI 会在值的任意位置查找 `://routing/onadd/`、`://autorouting/onadd/`、`://onadd/` 以及对应的 `add` 形式。

`<数据>` 可以是配置内容的 Base64、配置地址或配置文本本身。内容可以是 SKIPI 格式（见[配置文件](../configs/)）、Happ/Incy 的 JSON，或 v2rayNG 的规则数组，格式会被自动识别。

## 正文可以包含什么

SKIPI 会自行判断格式。支持：

- 每行一条的链接列表：`vless://`、`vmess://`、`trojan://`、`ss://`、`hysteria2://`、`socks://`，以及 WireGuard 和 AmneziaWG 链接；
- 整个列表经过 Base64 编码（普通或 URL 安全形式，带或不带填充）；
- 链接字符串组成的 JSON 数组。链接取自解码后的字符串，因此 `&` 和 `\/` 的转义不会破坏参数；
- Clash 和 Mihomo 的 YAML：VLESS、VMess、Trojan、Shadowsocks、Hysteria 2、SOCKS、HTTP、WireGuard 和 AmneziaWG 节点；
- WireGuard 或 AmneziaWG 的 `.conf` 文件，包括 AmneziaWG 3.1 的字段；
- `vpn://` 链接，即整个 `.conf` 的 Base64；
- 完整的 Xray JSON 配置：作为一个自定义服务器导入。

由 Xray JSON 对象（而非字符串）组成的数组会作为单独的服务器导入，而不是订阅列表。

## 更新

更新时，SKIPI 会根据连接指纹、地址和在列表中的位置，将新服务器与旧服务器对应起来。因此只改了名称的服务器仍是同一个服务器：分组和规则依然指向它。`profile-update-interval` 中的间隔会一直生效，直到你设置自己的间隔。

## 一个良好响应的示例

```
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
profile-title: base64:5oiR5Lus55qEIFZQTg==
profile-update-interval: 12
subscription-userinfo: upload=0; download=1073741824; total=107374182400; expire=1798675200
support-url: https://example.com/support
profile-web-page-url: https://example.com/account
announce: base64:5oGi5aSN6K6/6Zeu
autorouting: happ://routing/onadd/eyJOYW1lIjoi6Ieq5YqoIn0=

vless://...
vless://...
```
