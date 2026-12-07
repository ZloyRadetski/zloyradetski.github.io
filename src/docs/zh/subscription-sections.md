---
title: "订阅分区"
desc: "服务商如何把订阅中的服务器分到可折叠的分区里。"
order: 4
group: reference
---

> 将在 0.5.2 之后的版本中提供。

服务商可以把订阅中的服务器分到不同分区：“普通服务器”“无广告 YouTube”“游戏”等。SKIPI 把每个分区显示为可折叠的区块，带图标、名称和服务器数量。分区只改变列表的显示方式，不影响连接和路由。

订阅可以是任意格式：链接、Base64、JSON、Xray JSON、Mihomo（Clash）YAML。不属于任何分区的服务器排在最前面，在各分区之上。

## 如何传递分区

SKIPI 按顺序检查三个位置，取第一个找到内容的：

1. 响应头 `skipi-sections`。
2. 订阅正文中的一行 `#skipi-sections: ...`。如果正文是 Base64 编码的，SKIPI 会先解码再查找这一行。
3. 订阅为 Mihomo YAML 格式时的 `proxy-groups`。

响应头或这一行中放的是 JSON 清单，可以原样提供，也可以用带 `base64:` 前缀的 Base64。HTTP 响应头只能可靠地传输 ASCII，所以在响应头中使用中文名称或 emoji 时请用 `base64:`。

```
skipi-sections: base64:eyJ2IjoxLCJzZWN0aW9ucyI6W3sidGl0bGUiOiJZb3VUdWJlIiwiaWNvbiI6InlvdXR1YmUiLCJzZXJ2ZXJzIjpbIllUICoiXX1dfQ==
```

## 清单

```json
{
  "v": 1,
  "sections": [
    { "title": "普通服务器", "icon": "servers", "collapsed": false, "servers": ["🇩🇪 *", "🇳🇱 *"] },
    { "title": "无广告 YouTube", "icon": "youtube", "servers": ["YT *"] },
    { "id": "games", "title": "游戏", "icon": "games", "servers": ["🇯🇵 东京"] },
    { "title": "Roblox 和 Gemini", "icon": "🎮", "servers": "Games *" },
    { "title": "种子下载", "icon": "torrent", "servers": ["P2P *"] }
  ]
}
```

也可以不加外层对象，直接提供分区数组：`[{ "title": ..., "servers": [...] }, ...]`。

| 字段 | 必填 | 含义 |
|---|---|---|
| `title` | 是 | 名称，最多 64 个字符。没有名称的分区会被跳过 |
| `servers` | 否 | 服务器名称：字符串数组或单个字符串 |
| `icon` | 否 | 图标，见下文 |
| `collapsed` | 否 | 首次显示时是否折叠。默认 `true` |
| `id` | 否 | 固定标识。默认是名称的小写形式 |

如果打算给分区改名，请设置 `id`。用户在自己设备上做的修改（顺序、名称、移动过的服务器）都绑定在 `id` 上，没有 `id` 时改名会丢失这些修改。如果两个分区的 `id` 相同，第二个会加上 `-2`，第三个加 `-3`，以此类推。

### 服务器名称

服务器名称与 `servers` 中某个字符串匹配时，它就归入该分区。这里的名称就是用户看到的名称：链接的 `#名称`、Xray JSON 中的 `remarks`、Mihomo 中的 `name`。

- 不区分大小写，首尾空格不影响。
- `*` 表示任意文本：`"YT *"` 能匹配 “YT 德国” 和 “yt 荷兰”。
- 没有其他特殊字符，不支持正则表达式。

一个服务器可以属于多个分区。在搜索结果中，它只出现一次，位于第一个匹配的分区。

### 图标

| 值 | SKIPI 显示什么 |
|---|---|
| `youtube`、`telegram`、`instagram`、`tiktok`、`netflix`、`spotify`、`discord`、`whatsapp`、`twitch`、`steam`、`roblox`、`googlegemini`、`openai`、`claude`、`x`、`facebook`、`reddit`、`github`、`google`、`apple`、`playstation`、`epicgames`、`qbittorrent`、`threads`、`vk`、`notion`、`signal`、`viber`、`zoom` | 该服务的彩色标志。也接受 `gemini`、`chatgpt`、`twitter` |
| `servers`、`bank`、`games`、`torrent`、`movie`、`music`、`chat`、`shield`、`speed`、`globe`、`star`、`home`、`work`、`school`、`shopping`、`news`、`cloud`、`lock`、`phone`、`ai`、`video`、`block`、`bolt`、`favorite`、`folder` | 应用自带的图标。同义词：`gov` 和 `gosuslugi` 对应 `bank`，`game` 和 `gaming` 对应 `games`，`p2p` 对应 `torrent`，`film` 对应 `movie`，`tv` 对应 `video`，`noads` 和 `adblock` 对应 `block`，`world` 对应 `globe`，`fast` 对应 `speed`，`server` 对应 `servers` |
| `flag:de` | 按两位 ISO 代码显示国旗 |
| `data:image/png;base64,...`、`data:image/webp;base64,...` | 自定义图片，连同前缀不超过 12 KB |
| emoji，例如 `🎮` | 该 emoji |

未知的单词、`https://...` 链接或空值会显示为普通文件夹。SKIPI 不会从链接下载图片。

### 限制

- 清单不超过 64 KB。
- 最多 50 个分区，多余的会被丢弃。
- 每个分区最多 2000 个 `servers` 字符串，每个不超过 256 个字符。
- JSON 无效不会让订阅出错：SKIPI 只是不显示分区。

## 更新和删除

分区随订阅一起更新。如果新的响应中没有清单，SKIPI 会保留原来的分区。要删除分区，请提供空列表：`{"v":1,"sections":[]}`。

## Mihomo 策略组

Mihomo YAML 格式的订阅不需要额外添加任何内容。`proxy-groups` 中每个 `select`、`url-test`、`fallback` 或 `load-balance` 组都会成为一个分区：

- 分区包含该组 `proxies` 中的服务器，以及其 `use` 提供者中按 `filter` 筛选出的服务器；
- 其他组的名称、`DIRECT` 和 `REJECT` 会被跳过；
- 没有自己的服务器的组、只由其他组构成的组、包含订阅全部服务器的组不会成为分区；
- 组名开头的 emoji 会成为分区图标，国旗会显示为国家旗帜。

```yaml
proxy-groups:
  - name: "📺 YouTube"
    type: select
    proxies: ["YT 德国", "YT 荷兰"]
  - name: "🎮 游戏"
    type: url-test
    proxies: ["东京 1", "东京 2"]
```

如果这样的订阅同时提供了 `skipi-sections`，则以清单为准，忽略策略组。

## 面板示例

分区是按服务器名称建立的。最简单的方法是给服务器加上共同前缀（“YT ...”“P2P ...”），再用 `*` 引用。

**面板可以添加响应头。** 把清单编码为 Base64，带 `base64:` 前缀放进 `skipi-sections`：

```sh
printf '%s' '{"v":1,"sections":[{"title":"YouTube","icon":"youtube","servers":["YT *"]}]}' | base64 -w0
```

**无法设置响应头，但订阅经过 nginx。** 3x-ui、Marzban 和 Remnawave 常见这种情况：

```nginx
location /sub/ {
    proxy_pass http://127.0.0.1:2096;
    add_header skipi-sections "base64:eyJ2IjoxLCJzZWN0aW9ucyI6W3sidGl0bGUiOiJZb3VUdWJlIiwiaWNvbiI6InlvdXR1YmUiLCJzZXJ2ZXJzIjpbIllUICoiXX1dfQ==" always;
}
```

**可以修改订阅正文模板。** 在第一行添加注释。其他客户端通常会跳过以 `#` 开头的行：

```
#skipi-sections: {"v":1,"sections":[{"title":"种子下载","icon":"torrent","servers":["P2P *"]}]}
vless://...#P2P 德国
vless://...#德国
```

**Mihomo YAML**，例如 Marzban 或 Remnawave 中的 Clash 模板：有 `proxy-groups` 就够了，见上一节。

## 用户可以修改什么

用户只在自己的设备上修改分区，订阅更新后这些修改仍会保留。用户可以：

- 把服务器移到其他分区或移出分区：服务器菜单中的“移动到分区”；
- 创建自己的分区；
- 重命名分区，修改图标和在列表中的位置；
- 隐藏服务商的分区或删除自己的分区；
- 全部还原：分区菜单中的“恢复为提供商的设置”。

长按分区标题即可打开分区菜单。
