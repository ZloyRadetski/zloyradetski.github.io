---
title: "Subscriptions"
desc: "How SKIPI requests a subscription, which headers it reads and which body formats it understands."
order: 1
---

A subscription is a plain HTTP(S) address where a server returns a list of servers. Along with the list it can return a name, remaining traffic, an expiry date, an update interval and even a ready-made routing profile. All of this travels in response headers. Below is exactly what SKIPI reads.

## How SKIPI requests a subscription

The request is a `GET`. The default timeout is 10 seconds and can be changed in settings from 3 to 600. At most two redirects are allowed.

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

`x-hwid` contains no serial numbers in the clear. On a computer it is an HMAC-SHA256 of the machine identifier, the OS, the architecture and a random installation UUID, so without the subscription server it cannot be turned back into the source data.

Sending is switched on globally in settings, and for each subscription you can choose "as in settings", "always" or "never". An explicit choice on a subscription overrides the global one. These headers are not sent to another host on a redirect.

### age encryption

If a secret age key is set for the subscription, SKIPI sends the matching public key in the `X-Age-Public-Key` header. A response body that starts with `-----BEGIN AGE ENCRYPTED FILE-----` is decrypted with that key. Any other response is left as it is. Without a key an encrypted body is not accepted.

## Response headers

Names are case-insensitive. Every field except `subscription-userinfo` has a fallback: a line in the response body of the form `# name: value`. The header takes priority over the line. If a line with the same name appears in the body several times, the first one is used.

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

Expiry reminders (a day before, a week before, at the moment of expiry) are built from `expire`.

### Update interval

```
profile-update-interval: 12
```

A whole number of hours, greater than zero. The value is applied as the auto-update schedule until the user changes it. The interval you set in the app can be fractional, but no shorter than 15 minutes.

## Routing profile in a subscription

Along with the server list a service can hand out ready-made rules, so the user does not have to set them up by hand. SKIPI looks for a profile in this order:

1. `autorouting` in a header or in a `# autorouting: ...` line;
2. `routing`, then `skipi-config`, then `config` - first in headers, then in `# ...` lines;
3. any body line that is itself a routing link or an `http(s)` address.

The value can be:

| Form | Result |
|---|---|
| `skipi://conf/onadd/<data>` | add and make active right away |
| `skipi://conf/add/<data>` | add without activating |
| `skipi://routing/onadd/...`, `skipi://routing/add/...` | the same |
| `happ://routing/onadd/<data>`, `incy://routing/onadd/<data>` | Happ and Incy format, activated |
| `https://example.com/profile.conf` | download the profile from the address and activate it |
| the profile text itself | activate |

The marker can follow any provider scheme: SKIPI looks for `://routing/onadd/`, `://autorouting/onadd/`, `://onadd/` and the same with `add` anywhere in the value.

`<data>` is the Base64 of the profile contents, the profile address or the text itself. The contents can be in the SKIPI format (see [Configs](../configs/)), Happ/Incy JSON or a v2rayNG rule array - the format is detected automatically.

## What the body can contain

SKIPI detects the format itself. It understands:

- a list of links, one per line: `vless://`, `vmess://`, `trojan://`, `ss://`, `hysteria2://`, `socks://`, WireGuard and AmneziaWG links;
- the same list wrapped whole in Base64 (plain or URL-safe, with or without padding);
- a JSON array of link strings. Links are taken from the decoded strings, so escaping of `&` and `\/` does not break parameters;
- Clash and Mihomo YAML: VLESS, VMess, Trojan, Shadowsocks, Hysteria 2, SOCKS, HTTP, WireGuard and AmneziaWG nodes;
- a WireGuard or AmneziaWG `.conf` file, including AmneziaWG 3.1 fields;
- `vpn://` links - Base64 of a whole `.conf`;
- a full Xray JSON config: imported as one custom server.

An array of Xray JSON objects (not strings) is imported as a separate server, not as a subscription list.

## Updating

On update SKIPI matches new servers to old ones by connection fingerprint, address and position in the list. So a server whose only change is its name stays the same one: groups and rules still point to it. The interval from `profile-update-interval` applies until you set your own.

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
