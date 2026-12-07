---
title: "Routing"
desc: "Rules that decide which traffic goes through the proxy, goes direct or is blocked."
order: 1
group: reference
---

Routing decides where to send each connection. You write a list of rules, SKIPI turns it into Xray rules and applies it to traffic.

## How it works

Rules are checked from top to bottom. The first rule that matches decides where the connection goes, and the rest are not checked. If none matches, `FINAL` applies. Order therefore matters: put specific exceptions above general rules.

Each rule is one line:

```
TYPE,value,POLICY
```

For example:

```
DOMAIN-SUFFIX,example.com,DIRECT
GEOIP,ru,DIRECT
FINAL,PROXY
```

You can label a rule by adding a name after a space and two slashes. The name is shown on the rule card and travels with it when you drag it:

```
GEOSITE,youtube,PROXY // Video
```

Lines starting with `#` or `;` are comments.

## Policies

The last element of a rule is what to do with the connection.

| Policy | Action |
|---|---|
| `PROXY` | Send through the selected server |
| `DIRECT` | Send directly, bypassing the proxy |
| `REJECT` | Block. `BLOCK` is accepted too, and any entry that starts with `REJECT` |
| a group name | Send to a server group from `[Proxy Group]`, see [Configs](../configs/) |
| a server name | Send to one specific server; the name is compared case-insensitively |

The group or server name must match what is in the profile and in the server list. Case does not matter. If the name is not found, the connection goes to `PROXY` and SKIPI notes it in diagnostics.

## Rule types

### Domains

| Type | Matches | Example |
|---|---|---|
| `DOMAIN` | exactly this domain, no subdomains | `DOMAIN,example.com,PROXY` |
| `DOMAIN-SUFFIX` | the domain and all its subdomains | `DOMAIN-SUFFIX,google.com,DIRECT` |
| `DOMAIN-KEYWORD` | the word appears anywhere in the domain | `DOMAIN-KEYWORD,twitter,PROXY` |
| `DOMAIN-WILDCARD` | a mask with `*` (any characters) and `?` (one character) | `DOMAIN-WILDCARD,*.youtube.com,PROXY` |
| `GEOSITE` | a domain list from `geosite.dat` | `GEOSITE,youtube,PROXY` |
| `DOMAIN-SET` | the same, the value is stored as an Xray entry | `DOMAIN-SET,geosite:openai,PROXY` |

`DOMAIN-SUFFIX` is what you need in most cases: `google.com` covers `mail.google.com` too. `DOMAIN-KEYWORD` easily catches too much: `twitter` also matches `nottwitter.example`.

In `GEOSITE` you can write either `youtube` or `geosite:youtube`. You can refer to your own file: `ext:file.dat:tag`.

### IPs and ports

| Type | Matches | Example |
|---|---|---|
| `IP-CIDR`, `IP-CIDR6` | an IPv4 or IPv6 subnet, `/32` for a single address | `IP-CIDR,192.168.0.0/16,DIRECT` |
| `GEOIP` | a country or category from `geoip.dat` | `GEOIP,ru,DIRECT` |
| `DST-PORT` | destination port: one or a range | `DST-PORT,443,PROXY`, `DST-PORT,1000-2000,PROXY` |
| `NETWORK` | `tcp` or `udp` | `NETWORK,udp,REJECT` |
| `PROTOCOL` | the protocol the sniffer detected: `http`, `tls`, `quic`, `bittorrent` | `PROTOCOL,bittorrent,REJECT` |
| `RULE-SET` | a `geosite:`/`geoip:` set or a subnet | `RULE-SET,geosite:openai,PROXY` |
| `IP-ASN` | autonomous system number; needs a `geoip.dat` with such tags | `IP-ASN,13335,DIRECT` |

`GEOIP,private` covers local addresses: `10.x`, `192.168.x` and the like. It is usually placed first with `DIRECT`.

`PROTOCOL` works only when sniffing is on (it is on by default). `NETWORK,udp,REJECT` is useful for turning off QUIC and making sites fall back to TCP.

### FINAL

```
FINAL,PROXY
```

The action for everything the rules above did not catch. Only one `FINAL` is allowed, and it must come last: if rules follow it, SKIPI shows a warning. If there is none, traffic goes through `PROXY`. New rules you add in the editor are inserted before `FINAL`.

## Several conditions in one rule

Conditions can be combined in one rule with `AND` (all at once) and `OR` (any of them). Groups can be nested:

```
OR,((GEOSITE,google),(AND,((DOMAIN-SUFFIX,a.com),(DST-PORT,443)))),DIRECT
```

This reads as "a domain from the google geosite, or a.com on port 443 - direct". In the editor such a rule stays one card with a tree of conditions. Each group begins with a choice of "any of" or "all of".

How this reaches Xray: the tree is expanded into an OR of ANDs. Each AND branch whose conditions are of different types becomes one Xray rule, and identical conditions under an OR are merged into one list.

Limitations:

- `NOT` is not supported: Xray has no inversion. A line with `NOT` is not lost, but stays plain text, and a warning appears in diagnostics.
- Two conditions of the same type under `AND` (two domains, two IP lists) cannot be expressed. Such a rule is saved and exported but not applied, and the card shows a warning. SKIPI does not quietly drop the "extra" branch, because that would narrow the `OR`.
- Inside `OR` and `AND`, values cannot contain commas or parentheses.
- The tree can be at most 16 levels deep, and after expansion it must produce no more than 64 Xray rules.

## Server groups

A rule can lead not to one server but to a group. Groups are described in the `[Proxy Group]` section:

```
[Proxy Group]
Auto = url-test, Server A, Server B, url=https://www.gstatic.com/generate_204, interval=300
Backup = fallback, Server A, Server B
Manual = select, Server A, Server B

[Rule]
GEOSITE,openai,Auto
FINAL,PROXY
```

Members are the names of servers from your subscriptions and manual servers. Group types are covered in detail in [Configs](../configs/).

## Switched-off rules

A rule can be switched off in the table without deleting it. It stays in place but becomes a comment marked `skipi-disabled`, so other clients do not apply it either:

```
# skipi-disabled: GEOSITE,youtube,PROXY
```

Version 0.5.2 and earlier write a switched-off rule as an option after the policy: `GEOSITE,youtube,PROXY,skipi-disabled`. SKIPI still reads that form, and newer versions turn it into a comment when they save the profile.

## What SKIPI does not support

- `PROCESS-NAME`: on Android the core cannot see the process because of system isolation. To split traffic by app, use the app list in the profile settings. On a computer the rule is passed to the core, but do not rely on it matching.
- `USER-AGENT` and `URL-REGEX`: the core does not know them.
- `RULE-SET` with an `http(s)://` link: a rule that links to an external list is not downloaded and not applied. Use `GEOSITE`, `GEOIP` or the built-in lists instead.
- `NOT`: see above.

Such lines are kept in the file as they are and do not break the profile, but they do not change routing.

## Domain resolution strategy

The `route-domain-strategy` parameter in the `[SKIPI]` section decides whether SKIPI should turn a domain into an IP before checking IP rules:

| Value | Behavior |
|---|---|
| `AsIs` (default) | domains are matched only against domain rules |
| `IPIfNonMatch` | if no domain rule matched, the domain is resolved to an IP and checked again |
| `IPOnDemand` | the domain is resolved right away when an IP rule is met |

If you have many `GEOIP` and `IP-CIDR` rules and traffic goes by domain, `IPIfNonMatch` gives the effect you need but adds DNS queries.

## geosite and geoip files

`GEOSITE`, `GEOIP` and `DOMAIN-SET` need the `geosite.dat` and `geoip.dat` files. SKIPI downloads and updates them itself: the source and interval are set in the profile's resource settings. By default these are the Loyalsoldier builds. A profile can point to your own addresses:

```
[SKIPI]
resource-source = 5
resource-geoip-url = https://example.com/geoip.dat
resource-geosite-url = https://example.com/geosite.dat
resource-auto-update = true
resource-update-interval = 24
```

`resource-source = 5` selects "custom addresses". The interval is in hours. For the full list of keys see [Configs](../configs/).

## Importing rules from other formats

SKIPI understands rules from several sources and converts them to its own format.

### v2rayNG

You can paste a rule array from v2rayNG (or a single rule). The fields of one rule are combined with `AND`, the values inside a field with `OR`. One rule becomes one line:

- one value is a plain line;
- several values in a field become one `OR` rule;
- the name from `remarks` is kept after ` // `.

Details: a plain domain without a prefix means a substring in Xray, so it turns into `DOMAIN-KEYWORD`, not `DOMAIN-SUFFIX`. Disabled rules, DNS-only rules and rules with an unknown tag are skipped. A rule without conditions becomes `FINAL`. Values with commas and parentheses, for example some regular expressions, are dropped.

That is how rules become a new profile. If you import them from v2rayN straight into the rule table of an open profile, SKIPI asks whether to add them to the existing rules or replace them. Disabled rules then come over switched off. DNS-only rules, rules with `inboundTag` and rules with an unknown tag are skipped, and everything after a rule without conditions is dropped: v2rayN never gets past it.

### Happ and Incy

A JSON profile that a provider hands out as a `happ://routing/onadd/...` or `incy://routing/onadd/...` link is turned into a regular profile. Groups follow the order from `RouteOrder`:

| Group | Policy |
|---|---|
| `BlockSites`, `BlockIp` | `REJECT` |
| `ProxySites`, `ProxyIp` | `PROXY` |
| `DirectSites`, `DirectIp` | `DIRECT` |

Values in groups are parsed like this:

- `geosite:...` and `regexp:...` become `DOMAIN-SET`;
- `ext:...` becomes `DOMAIN-SET` in site groups and `GEOIP` in IP groups;
- `geoip:...` becomes `GEOIP`;
- `full:`, `domain:`, `keyword:` become `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`;
- an IP address or subnet becomes `IP-CIDR` (`IP-CIDR6` for IPv6);
- the rest becomes `DOMAIN-SUFFIX`.

Values with a comma or a line break are skipped. `FINAL,PROXY` is added at the end, or `FINAL,DIRECT` if `GlobalProxy` is `false`.

## Tips

1. Start with `GEOIP,private,DIRECT`: the local network should not go through the proxy.
2. Next put exceptions for services that must go direct or by their own route.
3. Set the country you need direct with `GEOIP,xx,DIRECT`, and sites with `GEOSITE`.
4. Always finish with `FINAL`, so you do not have to guess where the rest goes.
5. After editing, check the result: open a site that should go direct and one that should go through the proxy, and compare the IPs.

## Example

```
[Rule]
GEOIP,private,DIRECT // Local network
NETWORK,udp,REJECT // Turn off QUIC
PROTOCOL,bittorrent,DIRECT
GEOSITE,category-ads-all,REJECT // Ads
GEOSITE,openai,Auto // Via a group
GEOSITE,youtube,PROXY
GEOIP,ru,DIRECT
DOMAIN-SUFFIX,example.com,DIRECT
FINAL,PROXY
```
