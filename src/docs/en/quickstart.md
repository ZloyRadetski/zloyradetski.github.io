---
title: "Quick start"
desc: "Installing SKIPI, adding a server and connecting for the first time."
order: 1
group: start
---

SKIPI is a client and has no servers of its own. You need a subscription link or a server configuration from your provider or your own server.

## Installation

Builds are in the [GitHub releases](https://github.com/ZloyRadetski/skipi-box/releases).

| System | File | Notes |
|---|---|---|
| Android 7.0 and newer | `SKIPI-<abi>.apk` | almost every phone needs `arm64-v8a`; `armeabi-v7a`, `x86` and `x86_64` are also available |
| Windows x64 | `SKIPI-windows-x64.msi` or `-portable.zip` | the installer is unsigned, SmartScreen will warn you |
| Linux x64 | `.AppImage`, `.deb`, `.rpm`, `-portable.tar.gz` | packages install into `/opt/skipi` |
| macOS, Apple Silicon | `SKIPI-macos-arm64.dmg` | not signed or notarized, Gatekeeper will warn you |

Not sure which APK you need? `SKIPI-universal.apk` works on every phone but is larger.

## Add servers

- **Subscription.** Add its address and the server list updates itself. See [Subscriptions](../subscriptions/).
- **Clipboard or file.** "Import from clipboard" and "Import from file" accept server links, Base64, Clash and Mihomo YAML, WireGuard and AmneziaWG `.conf`, and Xray JSON.
- **QR code or link.** A link from an external source asks for confirmation before anything is added.
- **By hand.** VLESS, VMess, Trojan, Shadowsocks, Hysteria 2, MASQUE, NaiveProxy, WireGuard, AmneziaWG, SOCKS, HTTP or your own Xray JSON config.

You can combine servers into a **strategy group**, which picks a server by itself, or a **proxy chain** of two or more nodes.

You can select several servers in the list and ping, pin or delete them in one go. Pinned servers stay at the top. Multi-select and pins arrive in the release after 0.5.2.

<figure class="doc-shot">
<img src="../../../shots/server_list.webp" alt="Subscription servers with their latency" width="640" height="1428" loading="lazy" decoding="async" />
<figcaption>Subscription servers with their latency</figcaption>
</figure>

## Connect

1. Select a server on the home screen.
2. Press the connect button.
3. On Android the system asks for VPN permission the first time. The tunnel cannot start without it.
4. On a computer, choose how traffic is routed: system proxy or TUN mode. See [Windows, Linux and macOS](../desktop/).

<figure class="doc-shot">
<img src="../../../shots/main_classic_view.webp" alt="SKIPI home screen: connection and server list" width="640" height="1428" loading="lazy" decoding="async" />
<figcaption>SKIPI home screen: connection and server list</figcaption>
</figure>

## Check the result

Open "IP Information": the address should be the server's. Settings also offer a speed test and a DNS leak test. Server latency can be measured right in the list.

<figure class="doc-shot">
<img src="../../../shots/tools.webp" alt="Tools in the settings: speed test, DNS leak test, IP info, site checker" width="640" height="1428" loading="lazy" decoding="async" />
<figcaption>Tools in the settings: speed test, DNS leak test, IP info, site checker</figcaption>
</figure>

## What to set up next

- Rules for what goes through the proxy and what goes direct: [Routing](../routing/). Without rules all traffic goes through the proxy (`FINAL,PROXY`).
- On Android, which apps use the tunnel: [Android features](../android/).
- The update channel: stable, or nightly with pre-release builds. The "Download updates through the proxy" switch decides whether update checks and downloads go through the tunnel. It is on by default.
- If a site does not open, run the [site checker](../checker/). It shows whether your network blocks the site and which servers it works through.
- A backup, in "Backup & Reset".

The quickest way to find a setting is the search at the top of the settings screen.

<figure class="doc-shot">
<img src="../../../shots/routing_rules.webp" alt="Routing rules in SKIPI" width="640" height="1428" loading="lazy" decoding="async" />
<figcaption>Routing rules in SKIPI</figcaption>
</figure>
