---
title: "Subscription sections"
desc: "How a provider groups a subscription's servers into collapsible sections."
order: 4
group: reference
---

> Arrives in the release after 0.5.2.

A provider can group a subscription's servers into sections: "Regular servers", "YouTube without ads", "Government services" and so on. SKIPI shows each section as a collapsible block with an icon, a title and the number of servers. Sections only change how the list looks; they do not affect connecting or routing.

The subscription can be in any format: links, Base64, JSON, Xray JSON, Mihomo (Clash) YAML. Servers that are not in any section come first, above the sections.

## How to send sections

SKIPI looks in three places in order and takes the first one that has something:

1. The `skipi-sections` response header.
2. A `#skipi-sections: ...` line in the subscription body. If the body is Base64-encoded, SKIPI decodes it first and finds the line there.
3. The `proxy-groups`, if the subscription is Mihomo YAML.

The header or line holds a JSON manifest, as is or in Base64 with a `base64:` prefix. HTTP headers reliably carry only ASCII, so use `base64:` in a header with non-Latin titles or emoji.

```
skipi-sections: base64:eyJ2IjoxLCJzZWN0aW9ucyI6W3sidGl0bGUiOiJZb3VUdWJlIiwiaWNvbiI6InlvdXR1YmUiLCJzZXJ2ZXJzIjpbIllUICoiXX1dfQ==
```

## Manifest

```json
{
  "v": 1,
  "sections": [
    { "title": "Regular servers", "icon": "servers", "collapsed": false, "servers": ["🇩🇪 *", "🇳🇱 *"] },
    { "title": "YouTube without ads", "icon": "youtube", "servers": ["YT *"] },
    { "id": "gov", "title": "Government services", "icon": "bank", "servers": ["🇷🇺 Moscow"] },
    { "title": "Roblox and Gemini", "icon": "🎮", "servers": "Games *" },
    { "title": "Torrents", "icon": "torrent", "servers": ["P2P *"] }
  ]
}
```

You can also send just the array of sections, without the wrapper: `[{ "title": ..., "servers": [...] }, ...]`.

| Field | Required | Meaning |
|---|---|---|
| `title` | yes | Title, up to 64 characters. A section without a title is skipped |
| `servers` | no | Server names: an array of strings or one string |
| `icon` | no | Icon, see below |
| `collapsed` | no | Whether the section starts collapsed. Defaults to `true` |
| `id` | no | A permanent identifier. Defaults to the title in lower case |

Set an `id` if you plan to rename a section. Everything the user changed on their side (order, title, moved servers) is tied to the `id`, and without one a new title loses those changes. If two sections end up with the same `id`, the second gets `-2`, the third `-3` and so on.

### Server names

A server goes into a section if its name matches one of the strings in `servers`. The name is the one the user sees: the `#name` of a link, `remarks` in Xray JSON, `name` in Mihomo.

- Case and surrounding spaces do not matter.
- `*` stands for any text: `"YT *"` matches both "YT Germany" and "yt netherlands".
- There are no other special characters; regular expressions are not supported.

One server can be in several sections. In search results it shows once, in the first matching section.

### Icon

| Value | What SKIPI shows |
|---|---|
| `youtube`, `telegram`, `instagram`, `tiktok`, `netflix`, `spotify`, `discord`, `whatsapp`, `twitch`, `steam`, `roblox`, `googlegemini`, `openai`, `claude`, `x`, `facebook`, `reddit`, `github`, `google`, `apple`, `playstation`, `epicgames`, `qbittorrent`, `threads`, `vk`, `notion`, `signal`, `viber`, `zoom` | The service's logo in its colours. `gemini`, `chatgpt` and `twitter` also work |
| `servers`, `bank`, `games`, `torrent`, `movie`, `music`, `chat`, `shield`, `speed`, `globe`, `star`, `home`, `work`, `school`, `shopping`, `news`, `cloud`, `lock`, `phone`, `ai`, `video`, `block`, `bolt`, `favorite`, `folder` | An icon from the app's set. Synonyms: `gov` and `gosuslugi` for `bank`, `game` and `gaming` for `games`, `p2p` for `torrent`, `film` for `movie`, `tv` for `video`, `noads` and `adblock` for `block`, `world` for `globe`, `fast` for `speed`, `server` for `servers` |
| `flag:de` | A country flag by two-letter ISO code |
| `data:image/png;base64,...`, `data:image/webp;base64,...` | Your own picture, at most 12 KB including the prefix |
| an emoji, such as `🎮` | The emoji itself |

An unknown word, an `https://...` link or an empty value gives a plain folder. SKIPI does not download pictures from links.

### Limits

- The manifest is at most 64 KB.
- At most 50 sections; the rest are dropped.
- At most 2000 `servers` strings per section, each up to 256 characters.
- Invalid JSON does not break the subscription: SKIPI shows it without sections.

## Updating and removing

Sections are updated together with the subscription. If the new response has no manifest, SKIPI keeps the previous sections. To remove them, send an empty list: `{"v":1,"sections":[]}`.

## Mihomo groups

A Mihomo YAML subscription needs nothing extra. Every `select`, `url-test`, `fallback` or `load-balance` group in `proxy-groups` becomes a section:

- the section gets the servers from the group's `proxies` and the servers of its `use` providers, picked by `filter`;
- names of other groups, `DIRECT` and `REJECT` are skipped;
- a group without servers of its own, a group made only of other groups, and a group with every server of the subscription do not become sections;
- an emoji at the start of the group name becomes the section icon, and a flag becomes the country flag.

```yaml
proxy-groups:
  - name: "📺 YouTube"
    type: select
    proxies: ["YT Germany", "YT Netherlands"]
  - name: "🇷🇺 Government services"
    type: url-test
    proxies: ["Moscow 1", "Moscow 2"]
```

If such a subscription also sends `skipi-sections`, the manifest wins and the groups are ignored.

## Examples for panels

Sections are built from server names. The easiest way is to give servers a shared prefix ("YT ...", "P2P ...") and refer to it with `*`.

**The panel can add response headers.** Encode the manifest in Base64 and send it in `skipi-sections` with the `base64:` prefix:

```sh
printf '%s' '{"v":1,"sections":[{"title":"YouTube without ads","icon":"youtube","servers":["YT *"]}]}' | base64 -w0
```

**Headers cannot be set, but the subscription goes through nginx.** This is common with 3x-ui, Marzban and Remnawave:

```nginx
location /sub/ {
    proxy_pass http://127.0.0.1:2096;
    add_header skipi-sections "base64:eyJ2IjoxLCJzZWN0aW9ucyI6W3sidGl0bGUiOiJZb3VUdWJlIiwiaWNvbiI6InlvdXR1YmUiLCJzZXJ2ZXJzIjpbIllUICoiXX1dfQ==" always;
}
```

**The body template can be edited.** Add a comment as the first line. Other clients usually skip `#` lines:

```
#skipi-sections: {"v":1,"sections":[{"title":"Torrents","icon":"torrent","servers":["P2P *"]}]}
vless://...#P2P Germany
vless://...#Germany
```

**Mihomo YAML**, for example the Clash template in Marzban or Remnawave: `proxy-groups` are enough, see the section above.

## What the user can change

The user edits sections only on their own device, and the edits survive subscription updates. They can:

- move a server to another section or out of sections: the server menu, "Move to section";
- create their own sections;
- rename a section, change its icon and its place in the list;
- hide a provider's section or delete their own;
- put everything back: "As the provider made it" in the section menu.

The section menu opens with a long press on its header.
