---
title: "Local proxy"
desc: "Inbound SOCKS5 and HTTP, authentication, ports and LAN access."
order: 3
group: app
---

A connected SKIPI can accept connections from other programs. The settings are in "Inbound Local Proxy".

## What SKIPI listens on

| Proxy | Default address | Default state |
|---|---|---|
| SOCKS5 (with UDP) | `127.0.0.1:10808` | running, authentication on |
| HTTP | `127.0.0.1:10809` | off, authentication off |

The HTTP proxy is for browsers and programs without SOCKS support. On a computer it is enabled together with the system proxy. On Android an enabled HTTP proxy is advertised as the VPN's system proxy.

SOCKS5 and HTTP ports must differ and be between 1 and 65535.

## Authentication

Logins and passwords are generated randomly. "Generate random" creates new ones: the `skipi_` prefix and 16 random characters. The mode is set separately for SOCKS5 and HTTP:

| Mode | Which login applies |
|---|---|
| Auto | the one in your Xray JSON inbound, otherwise the one stored in SKIPI |
| Manual | the one you typed |
| From JSON | only from the JSON; without one the proxy is open without a password |
| Off | no authentication |

## Dynamic port

With this setting SKIPI takes a free port every time the service starts, for both SOCKS5 and HTTP. It helps when a port is busy, but external programs have to learn the new one each time.

## LAN access

"Listen on all network interfaces" binds both proxies to `0.0.0.0`. The settings then show the device IP address and the proxy addresses. Enter them on another device in the same network or connected to your hotspot.

> Make sure authentication is on first. Otherwise anyone on that network can use your proxy.

## Testing

```
curl -x socks5h://LOGIN:PASSWORD@127.0.0.1:10808 https://www.gstatic.com/generate_204 -i
curl -x http://127.0.0.1:10809 https://www.gstatic.com/generate_204 -i
```

A `204 No Content` response means the proxy works. The second command needs the HTTP proxy enabled; if it requires authentication, add the login and password to the address.
