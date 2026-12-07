---
title: "路由"
desc: "决定哪些流量走代理、直连或被拦截的规则。"
order: 1
group: reference
---

路由决定每个连接发往哪里。你编写规则列表，SKIPI 将其转换为 Xray 规则并应用到流量上。

## 工作原理

规则从上到下依次检查。第一条匹配的规则决定连接的去向，其余规则不再检查。如果都不匹配，则执行 `FINAL`。因此顺序很重要：把特殊的例外放在通用规则之前。

每条规则占一行：

```
类型,值,策略
```

例如：

```
DOMAIN-SUFFIX,example.com,DIRECT
GEOIP,cn,DIRECT
FINAL,PROXY
```

可以在规则后面加一个空格和两个斜杠，再写上名称。名称会显示在规则卡片上，拖动规则时会随之移动：

```
GEOSITE,youtube,PROXY // 视频
```

以 `#` 或 `;` 开头的行是注释。

## 策略

规则的最后一项是对连接采取的动作。

| 策略 | 动作 |
|---|---|
| `PROXY` | 经由所选服务器发送 |
| `DIRECT` | 直接发送，绕过代理 |
| `REJECT` | 拦截。也接受 `BLOCK`，以及任何以 `REJECT` 开头的写法 |
| 分组名称 | 发送到 `[Proxy Group]` 中的服务器分组，见[配置文件](../configs/) |
| 服务器名称 | 发送到指定的服务器，名称比较时不区分大小写 |

分组或服务器名称必须与配置和服务器列表中的一致，不区分大小写。如果找不到该名称，连接会走 `PROXY`，SKIPI 会在诊断信息中注明。

## 规则类型

### 域名

| 类型 | 匹配 | 示例 |
|---|---|---|
| `DOMAIN` | 恰好是该域名，不含子域名 | `DOMAIN,example.com,PROXY` |
| `DOMAIN-SUFFIX` | 该域名及其所有子域名 | `DOMAIN-SUFFIX,google.com,DIRECT` |
| `DOMAIN-KEYWORD` | 关键词出现在域名的任意位置 | `DOMAIN-KEYWORD,twitter,PROXY` |
| `DOMAIN-WILDCARD` | 带 `*`（任意字符）和 `?`（单个字符）的通配符 | `DOMAIN-WILDCARD,*.youtube.com,PROXY` |
| `GEOSITE` | `geosite.dat` 中的域名列表 | `GEOSITE,youtube,PROXY` |
| `DOMAIN-SET` | 同上，值保存为 Xray 条目 | `DOMAIN-SET,geosite:openai,PROXY` |

大多数情况下用 `DOMAIN-SUFFIX` 即可：`google.com` 同时覆盖 `mail.google.com`。`DOMAIN-KEYWORD` 很容易误伤：`twitter` 也会匹配 `nottwitter.example`。

`GEOSITE` 中既可以写 `youtube`，也可以写 `geosite:youtube`。还可以引用自己的文件：`ext:文件.dat:标签`。

### IP 与端口

| 类型 | 匹配 | 示例 |
|---|---|---|
| `IP-CIDR`、`IP-CIDR6` | IPv4 或 IPv6 子网，单个地址用 `/32` | `IP-CIDR,192.168.0.0/16,DIRECT` |
| `GEOIP` | `geoip.dat` 中的国家或类别 | `GEOIP,cn,DIRECT` |
| `DST-PORT` | 目标端口：单个端口或范围 | `DST-PORT,443,PROXY`、`DST-PORT,1000-2000,PROXY` |
| `NETWORK` | `tcp` 或 `udp` | `NETWORK,udp,REJECT` |
| `PROTOCOL` | 嗅探器识别出的协议：`http`、`tls`、`quic`、`bittorrent` | `PROTOCOL,bittorrent,REJECT` |
| `RULE-SET` | `geosite:`/`geoip:` 集合或子网 | `RULE-SET,geosite:openai,PROXY` |
| `IP-ASN` | 自治系统编号；需要包含此类标签的 `geoip.dat` | `IP-ASN,13335,DIRECT` |

`GEOIP,private` 覆盖本地地址：`10.x`、`192.168.x` 等。通常把它放在最前面，策略为 `DIRECT`。

`PROTOCOL` 仅在开启嗅探时有效（默认开启）。`NETWORK,udp,REJECT` 可用来禁用 QUIC，迫使网站回退到 TCP。

### FINAL

```
FINAL,PROXY
```

对上面所有规则都没有命中的流量执行的动作。只允许有一个 `FINAL`，并且必须放在最后：如果它后面还有规则，SKIPI 会给出警告。如果没有 `FINAL`，流量走 `PROXY`。你在编辑器中新增的规则会插入到 `FINAL` 之前。

## 一条规则中的多个条件

可以在一条规则中用 `AND`（同时满足）和 `OR`（满足其一）组合条件，分组可以嵌套：

```
OR,((GEOSITE,google),(AND,((DOMAIN-SUFFIX,a.com),(DST-PORT,443)))),DIRECT
```

它的含义是“google 的 geosite 域名，或端口 443 上的 a.com，直连”。在编辑器中，这样的规则仍是一张带条件树的卡片。每个分组都以“满足其一”或“全部满足”的选择开头。

它如何进入 Xray：条件树会展开为“多个 AND 的 OR”。条件类型不同的每个 AND 分支会成为一条 Xray 规则，OR 下相同类型的条件会合并为一个列表。

限制：

- 不支持 `NOT`：Xray 没有取反功能。含 `NOT` 的行不会丢失，但只保留为普通文本，诊断中会出现警告。
- `AND` 下不能有两个相同类型的条件（两个域名、两个 IP 列表）。这样的规则会被保存和导出，但不会生效，卡片上会亮起警告。SKIPI 不会悄悄丢掉“多余”的分支，因为那会缩小 `OR` 的范围。
- `OR` 和 `AND` 内部的值不能包含逗号和圆括号。
- 条件树不能超过 16 层，展开后不能超过 64 条 Xray 规则。

## 服务器分组

一条规则可以指向一个分组，而不仅是一台服务器。分组在 `[Proxy Group]` 段中定义：

```
[Proxy Group]
自动 = url-test, Server A, Server B, url=https://www.gstatic.com/generate_204, interval=300
备用 = fallback, Server A, Server B
手动 = select, Server A, Server B

[Rule]
GEOSITE,openai,自动
FINAL,PROXY
```

成员是你订阅中的服务器名称和手动添加的服务器名称。分组类型的详细说明见[配置文件](../configs/)。

## 停用的规则

规则可以在列表中停用而不删除。它保留在原位置，但会变成带 `skipi-disabled` 标记的注释，因此其他客户端也不会应用它：

```
# skipi-disabled: GEOSITE,youtube,PROXY
```

0.5.2 及更早的版本把停用的规则写成策略后面的参数：`GEOSITE,youtube,PROXY,skipi-disabled`。SKIPI 仍能读取这种写法，较新的版本在保存配置时会把它改写为注释。

## SKIPI 不支持的内容

- `PROCESS-NAME`：在 Android 上，由于系统隔离，内核看不到进程。要按应用分流，请使用配置设置中的应用列表。在电脑上该规则会传给内核，但不要依赖它一定命中。
- `USER-AGENT` 和 `URL-REGEX`：内核不支持。
- 带 `http(s)://` 链接的 `RULE-SET`：指向外部列表的链接规则不会被下载，也不会生效。请改用 `GEOSITE`、`GEOIP` 或内置列表。
- `NOT`：见上文。

这类行会原样保存在文件中，不会破坏配置，但不会改变路由。

## 域名解析策略

`[SKIPI]` 段中的 `route-domain-strategy` 参数决定 SKIPI 在按 IP 检查规则之前，是否要先把域名解析为 IP：

| 值 | 行为 |
|---|---|
| `AsIs`（默认） | 域名只与域名规则匹配 |
| `IPIfNonMatch` | 如果没有域名规则命中，则把域名解析为 IP 后再检查一次 |
| `IPOnDemand` | 遇到 IP 规则时立即解析域名 |

如果你有很多 `GEOIP` 和 `IP-CIDR` 规则，而流量是按域名访问的，`IPIfNonMatch` 能达到所需效果，但会增加 DNS 查询。

## geosite 与 geoip 文件

`GEOSITE`、`GEOIP` 和 `DOMAIN-SET` 需要 `geosite.dat` 和 `geoip.dat` 文件。SKIPI 会自行下载和更新：来源和间隔在配置的资源设置中指定。默认使用 Loyalsoldier 的版本。你也可以在配置中指定自己的地址：

```
[SKIPI]
resource-source = 5
resource-geoip-url = https://example.com/geoip.dat
resource-geosite-url = https://example.com/geosite.dat
resource-auto-update = true
resource-update-interval = 24
```

`resource-source = 5` 表示选用“自定义地址”。间隔单位为小时。完整的键列表见[配置文件](../configs/)。

## 从其他格式导入规则

SKIPI 能识别多种来源的规则，并自动转换为自己的格式。

### v2rayNG

可以粘贴 v2rayNG 的规则数组（或单条规则）。同一条规则的各字段以 `AND` 组合，字段内的多个值以 `OR` 组合。一条规则生成一行：

- 单个值生成普通的一行；
- 字段中有多个值时，生成一条 `OR` 规则；
- `remarks` 中的名称会保存在 ` // ` 之后。

注意事项：没有前缀的普通域名在 Xray 中表示子串，因此会转换为 `DOMAIN-KEYWORD`，而不是 `DOMAIN-SUFFIX`。已禁用的规则、仅用于 DNS 的规则以及带未知标签的规则会被跳过。没有条件的规则会变成 `FINAL`。含逗号和括号的值（例如某些正则表达式）会被丢弃。

以上是规则转换为新配置时的情况。如果把 v2rayN 的规则直接导入已打开配置的规则表，SKIPI 会询问是追加到现有规则还是替换它们。此时已禁用的规则会以停用状态导入。仅用于 DNS 的规则、带 `inboundTag` 的规则和带未知标签的规则会被跳过，没有条件的规则之后的所有规则都会被丢弃：v2rayN 永远不会执行到它们。

### Happ 与 Incy

服务商通过 `happ://routing/onadd/...` 或 `incy://routing/onadd/...` 链接提供的 JSON 配置，会被转换为普通配置。各分组按 `RouteOrder` 中的顺序排列：

| 分组 | 策略 |
|---|---|
| `BlockSites`、`BlockIp` | `REJECT` |
| `ProxySites`、`ProxyIp` | `PROXY` |
| `DirectSites`、`DirectIp` | `DIRECT` |

分组中的值按以下方式解析：

- `geosite:...` 和 `regexp:...` 为 `DOMAIN-SET`；
- `ext:...` 在网站分组中为 `DOMAIN-SET`，在 IP 分组中为 `GEOIP`；
- `geoip:...` 为 `GEOIP`；
- `full:`、`domain:`、`keyword:` 分别为 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`；
- IP 地址或子网为 `IP-CIDR`（IPv6 为 `IP-CIDR6`）；
- 其余为 `DOMAIN-SUFFIX`。

含逗号或换行的值会被跳过。末尾会添加 `FINAL,PROXY`，如果 `GlobalProxy` 为 `false`，则添加 `FINAL,DIRECT`。

## 建议

1. 从 `GEOIP,private,DIRECT` 开始：局域网不应走代理。
2. 接着为需要直连或走专属线路的服务设置例外。
3. 需要直连的国家用 `GEOIP,xx,DIRECT` 指定，网站则用 `GEOSITE`。
4. 末尾一定要写 `FINAL`，不必再猜其余流量去哪里。
5. 修改后验证结果：打开一个应当直连的网站和一个应当走代理的网站，比较两者的 IP。

## 示例

```
[Rule]
GEOIP,private,DIRECT // 局域网
NETWORK,udp,REJECT // 禁用 QUIC
PROTOCOL,bittorrent,DIRECT
GEOSITE,category-ads-all,REJECT // 广告
GEOSITE,openai,自动 // 走分组
GEOSITE,youtube,PROXY
GEOIP,cn,DIRECT
DOMAIN-SUFFIX,example.com,DIRECT
FINAL,PROXY
```
