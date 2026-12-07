---
title: "配置文件"
desc: "SKIPI 配置的格式：段、键、服务器分组和导入链接。"
order: 2
group: reference
---

配置（profile）是一个文本文件，包含路由规则、服务器分组、DNS 和各项设置。格式取自 Shadowrocket：方括号括起来的段，以及段内的各行。对于 Shadowrocket 没有的功能，SKIPI 增加了自己的 `[SKIPI]` 段。文件可以手写、在应用内编辑，也可以由订阅下发。

## 整体结构

```
# profile-name: 我的配置

[General]
dns-server = 94.140.14.14,94.140.15.15
ipv6 = true

[Host]
router.lan = 192.168.1.1

[Proxy Group]
自动 = url-test, Server A, Server B, url=https://www.gstatic.com/generate_204, interval=300

[Rule]
GEOIP,private,DIRECT
GEOIP,cn,DIRECT
FINAL,自动

[SKIPI]
profile-name = 我的配置
sniffing = true
```

- 以 `#` 或 `;` 开头的行是注释。
- 在第一个 `[段]` 出现之前、没有段名的内容会被忽略。
- 段名不区分大小写。
- SKIPI 不应用的段（`[MITM]`、`[Script]`、`[Header Rewrite]`）在编辑时会原样保留。来自 Shadowrocket 的配置在 SKIPI 中编辑后不会丢失这些段。
- 应用内的修改是精确到行的：只改动一行，注释和其他段保持原位。
- 无法解析的行会作为文本保留，并在诊断中给出警告。

<figure class="doc-shot">
<img src="../../../shots/config_editor.webp" alt="应用内的配置编辑器" width="640" height="1428" loading="lazy" decoding="async" />
<figcaption>应用内的配置编辑器</figcaption>
</figure>

## [General]

| 键 | 值 |
|---|---|
| `dns-server` | 以逗号分隔的 DNS 服务器。值 `system` 会被忽略 |
| `ipv6` | `true` 或 `false`：是否使用 IPv6 |
| `prefer-ipv6` | `true` 或 `false`：选择地址时是否优先使用 IPv6 |

布尔值在所有位置都接受 `true`、`yes`、`1` 和 `false`、`no`、`0`。无法识别的值会被应用内的设置替代。

支持 IP 地址形式的 DNS 服务器和 DoH（`https://.../dns-query`）。Xray 内核不支持 DNS-over-TLS 和 DNS-over-QUIC，此类条目不会生效。

## [Host]

为域名指定固定地址，相当于 hosts 文件：

```
[Host]
router.lan = 192.168.1.1
example.com = server:93.184.216.34
```

值中的 `server:` 前缀会被去掉。如果同样的数据也通过 `[SKIPI]` 中的 `dns-hosts` 键设置，则以后者为准。

## [Rule]

路由规则。关于类型、策略和顺序的详细说明，见[路由](../routing/)。

## [Proxy Group]

分组从多台服务器中选出一台。语法：

```
名称 = 类型, 成员, 成员, 键=值, ...
```

成员是你订阅中的服务器名称和手动添加的服务器名称（不区分大小写）。名称中含有逗号则无法使用：逗号用于分隔各个值。

### 类型

| 类型 | 作用 |
|---|---|
| `select` | 由你手动选择 |
| `url-test` | 自动选取响应最好的服务器 |
| `fallback` | 按延迟选择；在有检查结果之前使用列表中的第一个服务器 |
| `least-load` | 目前同样选择延迟最低的服务器 |
| `load-balance` | 从列表中随机选取 |
| `round-robin` | 依次轮流使用 |

别名：`leastping` 等同 `url-test`，`random` 等同 `load-balance`，`leastload` 等同 `least-load`，`roundrobin` 等同 `round-robin`。未知类型按 `select` 处理。配置中的所有自动策略组共用一套健康检查：使用第一个指定的 `url` 和最短的 `interval`。`url-test`、`fallback` 和 `least-load` 最多使用 16 个最快的服务器。`fallback` 列表中的第一个服务器始终保留在组内。

### 健康检查参数

除 `select` 外的所有类型都需要：

| 键 | 含义 |
|---|---|
| `url` | 用于测量响应的检测地址，例如 `https://www.gstatic.com/generate_204` |
| `interval` | 检查频率，单位为秒 |
| `timeout` | 1 到 30 秒（默认 5）。该值会保存，但目前 Xray 固定等待 5 秒 |

### SKIPI 参数

| 键 | 含义 |
|---|---|
| `skipi-display` | 在主界面何处显示该分组：`never`（默认）、`always`、`active_config`（仅当该配置处于活动状态时） |
| `skipi-burst-probe` | `true`（默认）或 `false`。保存在配置中，但目前对隧道没有影响 |

分组可以作为任意规则的策略：

```
[Rule]
GEOSITE,openai,自动
```

## [SKIPI]

用于存放 Shadowrocket 没有的设置。格式相同：`键 = 值`。多次出现的键保持文件中的顺序，单值的键以最后一个为准。列表（例如应用包名）通过重复键来设置。

如果缺少某个键，则使用应用内的设置。SKIPI 保存配置时，会把当前值完整写入 `[SKIPI]`。

### 配置与更新

| 键 | 值 |
|---|---|
| `profile-name` | 配置名称 |
| `profile-update-url` | 用于更新该配置的地址 |
| `profile-update-locked` | `true`：锁定，禁止从该地址更新配置 |
| `profile-auto-update` | `true` 或 `false`：是否自动更新 |
| `profile-update-interval` | 更新间隔，单位为小时 |

### 应用（Android）

| 键 | 值 |
|---|---|
| `per-app-mode` | `global`（全部流量）、`blacklist`（所选应用除外）、`whitelist`（仅所选应用） |
| `per-app-package` | 应用包名，例如 `org.telegram.messenger`。每个应用重复一次该键 |

### 流量

| 键 | 默认值 | 含义 |
|---|---|---|
| `sniffing` | `true` | 根据最初的数据包识别协议和域名 |
| `sniffing-route-only` | `true` | 仅将结果用于路由，不替换目标地址 |
| `mux` | `false` | 连接多路复用 |
| `mux-concurrency` | `8` | 单个连接中的流数量 |
| `mux-xudp-concurrency` | `16` | XUDP 的对应设置 |
| `mux-udp-443` | `0` | 443 端口上的 UDP 模式 |
| `fragment` | `false` | 拆分握手数据包 |
| `fragment-packets` | `tlshello` | 拆分哪些数据包 |
| `fragment-length` | `100-200` | 分片大小 |
| `fragment-interval` | `10-20` | 分片之间的间隔，单位为毫秒 |
| `route-domain-strategy` | `AsIs` | `AsIs`、`IPIfNonMatch`、`IPOnDemand`，见[路由](../routing/) |

### DNS

| 键 | 默认值 | 含义 |
|---|---|---|
| `proxy-dns` | `https://8.8.8.8/dns-query` | 经代理的流量所用的 DNS。多个值以逗号分隔 |
| `direct-dns` | `https://1.1.1.1/dns-query`、`https://8.8.8.8/dns-query` | 直连流量所用的 DNS |
| `direct-dns-domains` | 空 | 始终通过 `direct-dns` 解析的域名。格式：`domain:x`、`full:x`、`keyword:x`、`regexp:x`、`geosite:x`、`ext:...` 或普通名称 |
| `dns-hosts` | 空 | 固定地址 `域名: 地址[,地址]`。重复该键 |
| `tun-dns` | `8.8.8.8` | 隧道内的 DNS 地址 |
| `vpn-local-dns` | `true` | VPN 内部的本地 DNS 服务器 |
| `fake-dns` | `false` | FakeDNS：下发合成地址，以便据此还原域名 |
| `fake-dns-ip-pool` | `198.18.0.0/15` | FakeDNS 的地址范围 |
| `fake-dns-pool-size` | `65535` | 地址池大小 |
| `resolve-proxy-server-domain` | `true` | 保存在配置中，但目前不起作用 |
| `direct-dns-fallback-proxy` | `true` | 保存在配置中，但目前不起作用 |

如果在 `[SKIPI]` 中设置了 `proxy-dns` 或 `direct-dns`，它们优先于 `[General]` 中的 `dns-server`。

域名通过与其流量去向一致的 DNS 解析。`DIRECT` 规则中的域名交给 `direct-dns`，走代理或策略组的规则中的域名交给 `proxy-dns`。如果规则以 `FINAL,DIRECT` 结尾，其余所有域名也通过 `direct-dns` 解析。这样运营商看不到走代理的网站名称，而直连的网站会拿到适合你所在地区的地址。

只有域名规则参与。如果一条规则只把某个域名的部分流量直连（规则里带有端口、网络类型或协议），该域名仍通过 `proxy-dns` 解析，因为它的部分连接可能走代理。

### 网络

| 键 | 含义 |
|---|---|
| `network-activation` | `true`：在所选网络下自动启用此配置 |
| `network-transport` | `wifi` 或 `cellular`（也可写 `mobile`） |

### geosite 与 geoip 文件

| 键 | 含义 |
|---|---|
| `resource-source` | 来源编号：`0` Loyalsoldier，`1` v2fly，`2` Chocolate4U，`3` RunetFreedom，`4` Roscomvpn，`5` 自定义地址 |
| `resource-geoip-url`、`resource-geosite-url` | 当 `resource-source = 5` 时的文件地址 |
| `resource-geoip-cn-private-url` | 精简版 geoip 的地址 |
| `resource-direct-cidr-ipv4-url`、`resource-direct-cidr-ipv6-url` | 直连流量的子网列表 |
| `resource-user-agent` | 下载时使用的 User-Agent |
| `resource-auto-update` | 自动更新 |
| `resource-update-interval` | 间隔，单位为小时（默认 24） |
| `resource-custom-file` | 供 `ext:` 使用的自有文件。重复该键 |

## 导入链接

配置通过链接添加，链接可以放进二维码、网站上的按钮或订阅响应头。

| 链接 | 动作 |
|---|---|
| `skipi://conf/add/<数据>` | 添加配置 |
| `skipi://conf/onadd/<数据>` | 添加并设为活动配置 |
| `skipi://routing/add/<数据>`、`skipi://routing/onadd/<数据>` | 同上，只是名称不同 |
| `skipi://add/<地址>` | 添加订阅或服务器 |
| `skipi://import/<地址>` | 同上 |
| `skipi://open`、`skipi://close` | 打开应用、关闭应用 |
| `skipi://connect`、`skipi://disconnect`、`skipi://toggle` | 连接、断开、切换 |
| `skipi://theme/<代码>` | 添加颜色主题（需确认） |

`skipi://close` 同样只有在开启外部控制时才会执行。详见 [Android](../android/) 与[电脑端](../desktop/)。

`<数据>` 可以是包含配置内容的 Base64，可以是用于下载配置的 `http(s)://` 地址，也可以是配置文本本身。如果数据看起来像 Base64，则会先解码，否则按原样使用。数据中的 `+` 不会被转换成空格。

会改变应用内容的命令（`add`、`import`、`conf`、`routing`）始终需要确认：任何网站都可以发送这样的链接，用户必须能看到它来自哪里。控制隧道的命令（`connect`、`disconnect`、`toggle`）只有在设置中启用了外部控制时才会执行：电脑上是“外部控制”，Android 上是“广播控制”。

## 可转换为配置的格式

除 SKIPI 格式外，导入框中还可以粘贴：

- 完整的 Shadowrocket 配置；
- Happ 与 Incy 的路由 JSON（依据 `RouteOrder` 键，以及 `DirectSites`、`ProxySites`、`BlockSites`、`DirectIp`、`ProxyIp`、`BlockIp` 中的任意一个来识别）；
- v2rayNG 的规则数组。

格式会被自动识别。规则的具体转换方式见[路由](../routing/)。

### Happ 与 Incy 的 JSON

SKIPI 读取的字段：

| 字段 | 对应到 |
|---|---|
| `Name` | `profile-name` |
| `RouteOrder` | 分组顺序，例如 `block-proxy-direct` |
| `GlobalProxy` | 为 `true`（默认）时生成 `FINAL,PROXY`，为 `false` 时生成 `FINAL,DIRECT` |
| `BlockSites`、`ProxySites`、`DirectSites`、`BlockIp`、`ProxyIp`、`DirectIp` | `[Rule]` 中的规则 |
| `RemoteDNSType`、`RemoteDNSDomain`、`RemoteDNSIP`、`RemoteDns` | `proxy-dns` |
| `DomesticDNSType`、`DomesticDNSDomain`、`DomesticDNSIP`、`DomesticDns` | `direct-dns` |
| `DnsHosts` | `dns-hosts` |
| `FakeDNS` | `fake-dns` |
| `DomainStrategy` | `route-domain-strategy` |
| `Geoipurl`、`Geositeurl` | `resource-geoip-url`、`resource-geosite-url`（会选用匹配的来源或自定义地址） |

Xray 内核无法处理的 DNS 服务器（DoT，以及没有直接地址的 DoQ）不会被迁移，而是改用同一块中的普通 IP 地址。

## 最小配置

```
[Rule]
GEOIP,private,DIRECT
FINAL,PROXY
```

这就够了。其余一切都是默认值。

## “仅中国大陆直连”配置

```
# profile-name: 大陆直连

[General]
dns-server = 94.140.14.14,94.140.15.15
ipv6 = true

[Rule]
GEOIP,private,DIRECT
NETWORK,udp,REJECT // 不使用 QUIC
GEOSITE,category-ads-all,REJECT
GEOIP,cn,DIRECT
FINAL,PROXY

[SKIPI]
profile-name = 大陆直连
route-domain-strategy = IPIfNonMatch
```
