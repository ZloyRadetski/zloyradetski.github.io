---
title: "Subscriptions"
desc: "How SKIPI requests a subscription, which headers it reads and which body formats it understands."
order: 3
group: reference
---

A subscription is a plain HTTP(S) address where a server returns a list of servers. Along with the list it can return a name, remaining traffic, an expiry date, an update interval and even a ready-made routing profile. All of this travels in response headers. Below is exactly what SKIPI reads.

## How SKIPI requests a subscription

The request is a `GET`. The default timeout is 10 seconds and can be changed in settings from 3 to 600. At most two redirects are allowed. The response body must not exceed 32 MiB. A login and password in the address (`https://user:pass@host/`) are sent as Basic authorization, but not to another host on a redirect.

### Address

- You can paste `http://` and `https://` addresses by hand. For plain HTTP you must separately confirm that you understand the risk.
- Links that arrive from outside (a browser, a messenger, a QR code) are accepted on Android over HTTPS only.
- Any link from an external source needs confirmation before it is added. The dialog shows the host.

Install links from other clients are supported. Their host is `install-config` or `install-sub`, the subscription address is in the `url` parameter, and the name is in `name` or in the fragment (`#name`):

```
v2rayng://install-config?url=https%3A%2F%2Fexample.com%2Fsub#My+server
clash://install-config?url=https%3A%2F%2Fexample.com%2Fsub
clashmeta://install-config?url=...
flclashx://install-config?url=...
```

SKIPI's own link:

```
skipi://add/https%3A%2F%2Fexample.com%2Fsub
skipi://add/aHR0cHM6Ly9leGFtcGxlLmNvbS9zdWI
```

What follows `skipi://add/` can be a URL-encoded address or Base64. If it is not `http(s)` but a server link (`vless://...`), a single server is added. `skipi://import/` works the same way.

### Redirects

Subscriptions often reach the app through links controlled by a third party, so redirects are checked:

- a downgrade from `https` to `http` is rejected;
- a target that is not `http(s)` is rejected;
- a jump to another host at `localhost`, `*.local`, `*.internal` or into a private network (`10.x`, `127.x`, `169.254.x`, `172.16-31.x`, `192.168.x`, `100.64-127.x`, as well as local IPv6) is rejected;
- if the host changed, SKIPI carries on, but without the device identifier and the age key (see below).

A subscription on your own host in a local network may redirect within that same host.

### User-Agent

By default `SKIPI/<version>/Android` or `SKIPI/<version>/Desktop` is sent. Many panels return a different format depending on the client, so you can pick another one in settings and in each subscription. Ready-made options:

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

You can type your own string. If you leave the SKIPI value, the current one is filled in.

### Device headers

So that panels with a device limit can tell one device from another, SKIPI can add these to the request:

| Header | Value |
|---|---|
| `x-client` | `SKIPI` |
| `x-app-version` | app version |
| `x-device-os` | `Android` or the OS name on a computer |
| `x-ver-os` | OS version |
| `x-device-model` | phone model; on a computer, the architecture |
| `x-hwid` | installation identifier |
| `X-Device-ID` | the same value as `x-hwid` |

`x-hwid` is an HMAC-SHA256 of 64 hex characters. On Android it is computed from ANDROID_ID, the manufacturer, the model and a random installation UUID; on a computer from the machine identifier, the OS, the architecture and the same kind of UUID. It holds no serial numbers in the clear, and the source data cannot be recovered from it.

Sending is on by default. You can turn it off globally in settings, and for each subscription choose "as in settings", "enabled" or "disabled". An explicit choice on a subscription overrides the global one. These headers are not sent to another host on a redirect.

### age encryption

If a secret age key is set for the subscription, SKIPI sends the matching public key in the `X-Age-Public-Key` header. A response body that starts with `-----BEGIN AGE ENCRYPTED FILE-----` is decrypted with that key. Any other response is left as it is. Without a key an encrypted body is not accepted.

## Response headers

Names are case-insensitive. Every field except `subscription-userinfo` and `subscription-name` has a fallback: a line in the response body of the form `# name: value`. The header takes priority over the line. If a line with the same name appears in the body several times, the first one is used.

| Header | What it does |
|---|---|
| `profile-title` | The subscription name. Fallback name: `subscription-name` |
| `profile-description` | Description |
| `announce` | A short announcement from the service |
| `announce-url` | The link opened from the announcement |
| `support-url` | Support page |
| `support-email` | Support address |
| `profile-web-page-url` | The personal account page. Fallback name: `homepage` |
| `subscription-userinfo` | Traffic and expiry, see below |
| `profile-update-interval` | How often to update, in hours |
| `autorouting` | The routing profile to apply |
| `routing`, `skipi-config`, `config` | The same, with lower priority |
| `skipi-fallback-url` | Spare subscription address, see [below](#fallback-address-and-domain-change) |
| `skipi-domain` | New subscription domain, see [below](#fallback-address-and-domain-change) |
| `skipi-sections` | Sections in the server list, see [Subscription sections](../subscription-sections/) |

### Value encoding

Names and texts often contain non-Latin characters, while HTTP headers must be ASCII. So for `profile-title`, `subscription-name`, `profile-description` and `announce` SKIPI accepts:

- plain text: `profile-title: My VPN`. If the value contains spaces, it is shown as is;
- Base64 with a prefix: `profile-title: base64:T3VyIFZQTg==`;
- plain Base64 (including URL-safe and without `=`), possibly wrapped in URL encoding as well.

A value is decoded only if the result is readable UTF-8. Otherwise the original string is shown. Quotes at the edges are removed.

### Traffic and expiry

```
subscription-userinfo: upload=1073741824; download=5368709120; total=107374182400; expire=1798675200
```

- `upload`, `download`, `total` are bytes;
- `expire` is Unix time in seconds (UTC);
- pairs are separated by `;`, in any order;
- a negative, empty or non-numeric value counts as "unknown" and is not shown in the interface.

Expiry reminders are built from `expire`. By default they arrive 3 days and 1 day before; you can set your own in minutes, hours, days, weeks or at the moment of expiry.

### Update interval

```
profile-update-interval: 12
```

A whole number of hours, greater than zero. The value is applied as the auto-update schedule until the user changes it. The interval you set in the app can be fractional, but no shorter than 15 minutes.

## Fallback address and domain change

> Arrives in the release after 0.5.2.

When a subscription address gets blocked or the service moves, users lose their servers. Two headers help avoid that. Both can also be sent as a line in the body: `#skipi-fallback-url: ...`, `#skipi-domain: ...`.

### Fallback address

```
skipi-fallback-url: https://backup.example.net/sub/abc123
```

SKIPI stores this address. If on the next update the main address returns an error or an empty list, SKIPI requests the fallback right away. The subscription address itself does not change, and the next update starts from the main one again. If the fallback fails too, the user sees the main address's error.

- Only `https://` is accepted. Addresses on the local network are not requested.
- A response without the header keeps the stored address; an empty `skipi-fallback-url:` removes it.
- The fallback must serve the same subscription: the same token, the same format.

### Domain change

```
skipi-domain: example.com
```

SKIPI replaces only the host in the subscription address. The path, token and parameters stay:

| Subscription address | `skipi-domain` | New address |
|---|---|---|
| `https://sub.example.com/sub.txt` | `example.com` | `https://example.com/sub.txt` |
| `https://sub.example.com:2096/sub/abc?x=1` | `example.com` | `https://example.com:2096/sub/abc?x=1` |
| `https://sub.example.com:2096/sub/abc` | `new.example.net:443` | `https://new.example.net:443/sub/abc` |

- The value is a host with an optional port. Without a port, the old one stays. `https://example.com/` also works and means `example.com`.
- The new address is checked during the same update. The subscription moves only if it returned servers. If not, it stays on the old address and SKIPI tries again on the next update.
- If the subscription is already on that domain, the header does nothing, so you can send it all the time.
- Addresses on the local network are not requested.

The header also works from an old address that no longer serves servers. For example, the old domain can answer with a stub that carries only `skipi-domain`, and subscriptions will move to the new one.

If your panel cannot add custom headers, add them in nginx (`add_header ... always;`) or as a `#` line in the body template.

## Routing profile in a subscription

Along with the server list a service can hand out ready-made rules, so the user does not have to set them up by hand. SKIPI looks for a profile in this order:

1. `autorouting` in a header or in a `# autorouting: ...` line;
2. `routing`, then `skipi-config`, then `config` - first in headers, then in `# ...` lines;
3. any body line that contains a routing link. A plain `http(s)` address line is not treated as a profile.

The value can be:

| Form | Result |
|---|---|
| `skipi://conf/onadd/<data>` | add and make active right away |
| `skipi://conf/add/<data>` | add without activating |
| `skipi://routing/onadd/...`, `skipi://routing/add/...` | the same |
| `happ://routing/onadd/<data>`, `incy://routing/onadd/<data>` | Happ and Incy format, activated |
| `https://example.com/profile.conf` | download the profile from the address and activate it |
| the profile text itself | activate |

The marker can follow any provider scheme: SKIPI looks in the value for `://routing/onadd/`, `://autorouting/onadd/`, `://onadd/` and `://routing/` (the profile is activated), and for `://routing/add/` and `://autorouting/add/` (only added).

`<data>` is the Base64 of the profile contents, the profile address or the text itself. The contents can be in the SKIPI format (see [Configs](../configs/)), Happ/Incy JSON or a v2rayNG rule array - the format is detected automatically.

## What the body can contain

SKIPI detects the format itself. It understands:

- a list of links, one per line: `vless://`, `vmess://`, `trojan://`, `ss://`, `hysteria2://` (`hy2://`), `socks://`, `socks4://`, `socks5://`, `http://`, `wireguard://`, `amneziawg://` (`awg://`), `masque://`, `naive+https://`, `naive+quic://`;
- the same list wrapped whole in Base64 (plain or URL-safe, with or without padding);
- a JSON array of link strings. Links are taken from the decoded strings, so escaping of `&` and `\/` does not break parameters;
- Clash and Mihomo YAML: VLESS, VMess, Trojan, Shadowsocks, Hysteria 2, MASQUE, SOCKS, HTTP, WireGuard and AmneziaWG nodes;
- a WireGuard or AmneziaWG `.conf` file, including AmneziaWG 3.1 fields;
- `vpn://` links - Base64 of a whole `.conf`;
- a full Xray JSON config: an object becomes one custom server, and an array of objects becomes several, one per config.

The name of such a server comes from the `remarks`, `remark`, `name` or `tag` field.

## Updating

On update SKIPI matches new servers to old ones by connection fingerprint: address, port, keys and transport settings, without the name. On Android, if no fingerprint matches, it also looks by address and by position in the list. So a server whose only change is its name stays the same one: groups and rules still point to it. The interval from `profile-update-interval` applies until you set your own.

## An example of a good response

```
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
profile-title: base64:T3VyIFZQTg==
profile-update-interval: 12
subscription-userinfo: upload=0; download=1073741824; total=107374182400; expire=1798675200
support-url: https://example.com/support
profile-web-page-url: https://example.com/account
announce: base64:QWNjZXNzIHJlc3RvcmF0aW9u
autorouting: happ://routing/onadd/eyJOYW1lIjoiQXV0byJ9

vless://...
vless://...
```
