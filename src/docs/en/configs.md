---
title: "Configs"
desc: "The SKIPI profile format: sections, keys, server groups and import links."
order: 2
group: reference
---

A profile (config) is a single text file with routing rules, server groups, DNS and settings. The format comes from Shadowrocket: sections in square brackets and lines inside them. SKIPI added its own `[SKIPI]` section for everything Shadowrocket lacks. You can write the file by hand, edit it in the app or serve it from a subscription.

## Overall structure

```
# profile-name: My profile

[General]
dns-server = 94.140.14.14,94.140.15.15
ipv6 = true

[Host]
router.lan = 192.168.1.1

[Proxy Group]
Auto = url-test, Server A, Server B, url=https://www.gstatic.com/generate_204, interval=300

[Rule]
GEOIP,private,DIRECT
GEOIP,ru,DIRECT
FINAL,Auto

[SKIPI]
profile-name = My profile
sniffing = true
```

- Lines starting with `#` or `;` are comments.
- Anything above the first `[Section]` that has no section name is ignored.
- Section names are case-insensitive.
- Sections SKIPI does not apply (`[MITM]`, `[Script]`, `[Header Rewrite]`) are kept unchanged when you edit. A profile that came from Shadowrocket does not lose them when edited in SKIPI.
- Edits in the app are surgical: one line changes, comments and the other sections stay where they were.
- A line that could not be parsed is kept as text, and a warning appears in diagnostics.

<figure class="doc-shot">
<img src="../../../shots/config_editor.webp" alt="The profile editor in the app" width="640" height="1428" loading="lazy" decoding="async" />
<figcaption>The profile editor in the app</figcaption>
</figure>

## [General]

| Key | Value |
|---|---|
| `dns-server` | DNS servers separated by commas. The value `system` is ignored |
| `ipv6` | `true` or `false`: whether to use IPv6 |
| `prefer-ipv6` | `true` or `false`: prefer IPv6 when picking an address |

Boolean values are accepted everywhere as `true`, `yes`, `1` and `false`, `no`, `0`. An unrecognized value is replaced by the app setting.

DNS servers are supported as an IP address and as DoH (`https://.../dns-query`). The Xray core does not support DNS-over-TLS or DNS-over-QUIC, so such entries will not work.

## [Host]

Fixed addresses for names - an analogue of the hosts file:

```
[Host]
router.lan = 192.168.1.1
example.com = server:93.184.216.34
```

The `server:` prefix in a value is dropped. If the same data is set through the `dns-hosts` key in `[SKIPI]`, that key wins.

## [Rule]

Routing rules. A detailed guide to types, policies and order is in [Routing](../routing/).

## [Proxy Group]

A group picks a server out of several. Syntax:

```
Name = type, member, member, key=value, ...
```

Members are the names of servers from your subscriptions and manual servers (case-insensitive). A name that contains a comma will not work: a comma separates values.

### Types

| Type | What it does |
|---|---|
| `select` | you choose by hand |
| `url-test` | picks the server with the best response by itself |
| `fallback` | picks by latency; until there are check results it uses the first server in the list |
| `least-load` | currently also picks the server with the lowest latency |
| `load-balance` | a random pick from the list |
| `round-robin` | one after another |

Aliases: `leastping` for `url-test`, `random` for `load-balance`, `leastload` for `least-load`, `roundrobin` for `round-robin`. An unknown type is read as `select`. All automatic groups of a profile share one health check: the first `url` given and the shortest `interval`. `url-test`, `fallback` and `least-load` use at most the 16 fastest servers. In `fallback` the first server of the list always stays in.

### Health check parameters

Needed by all types except `select`:

| Key | Meaning |
|---|---|
| `url` | the address checked to measure response, for example `https://www.gstatic.com/generate_204` |
| `interval` | how often to check, in seconds |
| `timeout` | from 1 to 30 seconds (default 5). The value is stored, but Xray currently always waits 5 seconds |

### SKIPI parameters

| Key | Meaning |
|---|---|
| `skipi-display` | where to show the group on the main screen: `never` (default), `always`, `active_config` (only while this profile is active) |
| `skipi-burst-probe` | `true` (default) or `false`. Stored in the profile, but currently has no effect on the tunnel |

A group can be used as the policy of any rule:

```
[Rule]
GEOSITE,openai,Auto
```

## [SKIPI]

A section for settings Shadowrocket does not have. The format is the same: `key = value`. A key that appears several times keeps the file order, while for single values the last one wins. Lists (for example app packages) are set by repeating the key.

If a key is missing, the app setting is used. When SKIPI saves a profile, it writes the current values into `[SKIPI]` in full.

### Profile and updating

| Key | Value |
|---|---|
| `profile-name` | profile name |
| `profile-update-url` | the address the profile is updated from |
| `profile-update-locked` | `true`: lock profile updating from the address |
| `profile-auto-update` | `true` or `false`: update automatically |
| `profile-update-interval` | update interval in hours |

### Apps (Android)

| Key | Value |
|---|---|
| `per-app-mode` | `global` (all traffic), `blacklist` (all except the selected), `whitelist` (only the selected) |
| `per-app-package` | a package identifier, for example `org.telegram.messenger`. The key is repeated for each app |

### Traffic

| Key | Default | Value |
|---|---|---|
| `sniffing` | `true` | detect protocol and domain from the first packets |
| `sniffing-route-only` | `true` | use the result for routing only, do not replace the destination address |
| `mux` | `false` | connection multiplexing |
| `mux-concurrency` | `8` | number of streams in one connection |
| `mux-xudp-concurrency` | `16` | the same for XUDP |
| `mux-udp-443` | `0` | UDP mode on port 443 |
| `fragment` | `false` | splitting handshake packets |
| `fragment-packets` | `tlshello` | which packets to split |
| `fragment-length` | `100-200` | size of the pieces |
| `fragment-interval` | `10-20` | pause between pieces, ms |
| `route-domain-strategy` | `AsIs` | `AsIs`, `IPIfNonMatch`, `IPOnDemand`, see [Routing](../routing/) |

### DNS

| Key | Default | Value |
|---|---|---|
| `proxy-dns` | `https://8.8.8.8/dns-query` | DNS for traffic through the proxy. Several values separated by commas |
| `direct-dns` | `https://1.1.1.1/dns-query`, `https://8.8.8.8/dns-query` | DNS for direct traffic |
| `direct-dns-domains` | empty | domains that always resolve through `direct-dns`. Formats: `domain:x`, `full:x`, `keyword:x`, `regexp:x`, `geosite:x`, `ext:...` or a plain name |
| `dns-hosts` | empty | permanent addresses `domain: address[,address]`. The key is repeated |
| `tun-dns` | `8.8.8.8` | DNS address inside the tunnel |
| `vpn-local-dns` | `true` | a local DNS server inside the VPN |
| `fake-dns` | `false` | FakeDNS: hand out synthetic addresses so the domain can be recovered from them |
| `fake-dns-ip-pool` | `198.18.0.0/15` | FakeDNS address range |
| `fake-dns-pool-size` | `65535` | pool size |
| `resolve-proxy-server-domain` | `true` | kept in the profile, but has no effect at the moment |
| `direct-dns-fallback-proxy` | `true` | kept in the profile, but has no effect at the moment |

If `proxy-dns` or `direct-dns` are set in `[SKIPI]`, they take priority over `dns-server` from `[General]`.

A domain is resolved through the DNS that matches where the rules send its traffic. A domain from a `DIRECT` rule goes to `direct-dns`; a domain from a rule with a proxy or a group goes to `proxy-dns`. If the rules end with `FINAL,DIRECT`, every other domain is resolved through `direct-dns` as well. Your ISP does not see the names of sites that go through the proxy, and sites that go direct get addresses for your region.

Only domain rules count. If a rule sends only part of a domain's traffic direct (it has a port, a network or a protocol), the domain is still resolved through `proxy-dns`, because some of its connections may go through the proxy.

### Network

| Key | Value |
|---|---|
| `network-activation` | `true`: turn this profile on automatically on the selected network |
| `network-transport` | `wifi` or `cellular` (also `mobile`) |

### geosite and geoip files

| Key | Value |
|---|---|
| `resource-source` | source number: `0` Loyalsoldier, `1` v2fly, `2` Chocolate4U, `3` RunetFreedom, `4` Roscomvpn, `5` custom addresses |
| `resource-geoip-url`, `resource-geosite-url` | file addresses when `resource-source = 5` |
| `resource-geoip-cn-private-url` | address of the lightweight geoip |
| `resource-direct-cidr-ipv4-url`, `resource-direct-cidr-ipv6-url` | subnet lists for direct traffic |
| `resource-user-agent` | User-Agent used for downloading |
| `resource-auto-update` | automatic update |
| `resource-update-interval` | interval in hours (default 24) |
| `resource-custom-file` | your own file for `ext:`. The key is repeated |

## Import links

A profile is added by a link that you can put in a QR code, a button on a website or a subscription header.

| Link | Action |
|---|---|
| `skipi://conf/add/<data>` | add a profile |
| `skipi://conf/onadd/<data>` | add and make active |
| `skipi://routing/add/<data>`, `skipi://routing/onadd/<data>` | the same under another name |
| `skipi://add/<address>` | add a subscription or a server |
| `skipi://import/<address>` | the same |
| `skipi://open`, `skipi://close` | open the app, close it |
| `skipi://connect`, `skipi://disconnect`, `skipi://toggle` | turn on, turn off, switch |
| `skipi://theme/<code>` | add a colour theme (after confirmation) |

`skipi://close` also runs only when external control is enabled. See [Android](../android/) and [desktop](../desktop/).

`<data>` is Base64 with the profile contents, or an `http(s)://` address the profile is downloaded from, or the text itself. If the data looks like Base64 it is decoded, otherwise it is taken as is. A `+` sign in the data is not turned into a space.

Commands that change the app's content (`add`, `import`, `conf`, `routing`) always need confirmation: any website can send such a link, and the user must see where it came from. Tunnel control commands (`connect`, `disconnect`, `toggle`) run only when external control is enabled in settings: "External control" on a computer, "Broadcast control" on Android.

## Formats that become a profile

Besides the SKIPI format, you can paste into the import field:

- a whole Shadowrocket profile;
- Happ and Incy routing JSON (recognized by the `RouteOrder` key and one of `DirectSites`, `ProxySites`, `BlockSites`, `DirectIp`, `ProxyIp`, `BlockIp`);
- a rule array from v2rayNG.

The format is detected automatically. How rules are converted is described in [Routing](../routing/).

### Happ and Incy JSON

The fields SKIPI reads:

| Field | Where it goes |
|---|---|
| `Name` | `profile-name` |
| `RouteOrder` | the order of groups, for example `block-proxy-direct` |
| `GlobalProxy` | `FINAL,PROXY` when `true` (default) and `FINAL,DIRECT` when `false` |
| `BlockSites`, `ProxySites`, `DirectSites`, `BlockIp`, `ProxyIp`, `DirectIp` | `[Rule]` rules |
| `RemoteDNSType`, `RemoteDNSDomain`, `RemoteDNSIP`, `RemoteDns` | `proxy-dns` |
| `DomesticDNSType`, `DomesticDNSDomain`, `DomesticDNSIP`, `DomesticDns` | `direct-dns` |
| `DnsHosts` | `dns-hosts` |
| `FakeDNS` | `fake-dns` |
| `DomainStrategy` | `route-domain-strategy` |
| `Geoipurl`, `Geositeurl` | `resource-geoip-url`, `resource-geosite-url` (a matching source or custom addresses is chosen) |

DNS servers the Xray core cannot handle (DoT, DoQ without a direct address) are not carried over: a plain IP address from the same block is used instead.

## A minimal profile

```
[Rule]
GEOIP,private,DIRECT
FINAL,PROXY
```

That is enough. Everything else is defaults.

## A "only Russia direct" profile

```
# profile-name: Russia direct

[General]
dns-server = 94.140.14.14,94.140.15.15
ipv6 = true

[Rule]
GEOIP,private,DIRECT
NETWORK,udp,REJECT // No QUIC
GEOSITE,category-ads-all,REJECT
GEOIP,ru,DIRECT
FINAL,PROXY

[SKIPI]
profile-name = Russia direct
route-domain-strategy = IPIfNonMatch
```
