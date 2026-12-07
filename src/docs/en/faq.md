---
title: "FAQ"
desc: "Common problems with subscriptions, routing and connecting."
order: 2
group: start
---

## A subscription cannot be added or updated

- On Android, links from outside the app are accepted over HTTPS only. Paste an `http://` address by hand.
- More than two redirects, a downgrade from `https` to `http` and redirects into a local network are rejected.
- Some panels require device identifiers. Check the device headers setting of the subscription and the global one.
- A panel may send another format or refuse because of the User-Agent. Choose a different one in the subscription settings.
- For a slow server, increase the timeout.

See [Subscriptions](../subscriptions/).

## The subscription updated but there are no servers

SKIPI imports only what it can parse; the formats are listed in [Subscriptions](../subscriptions/). A login page or HTML instead of a list usually means a wrong address or a User-Agent block. An age-encrypted response needs the secret key.

## A rule does not work

1. Rules are read from top to bottom: an earlier one may have matched.
2. Look at the rule card: a warning means the rule is not applied. A switched-off rule does nothing either.
3. `NOT`, `RULE-SET` with a link, `USER-AGENT` and `URL-REGEX` are not supported.
4. `GEOSITE` and `GEOIP` need downloaded files that contain the tag.
5. A policy with an unknown name goes to `PROXY`.
6. "Strict full tunnel" switches off every `DIRECT`.

## A site or service does not open

Run the [site checker](../checker/). It shows whether your network blocks the site, whether it opens through the current server, and finds a server it works through.

## An update does not download

Update checks and downloads go through the tunnel by default. If your server does not let you reach GitHub, turn off "Download updates through the proxy" in the settings under "About project" → "Updates" and SKIPI will download directly. You can also download builds by hand from the [releases page](https://github.com/ZloyRadetski/skipi-box/releases).

## Local addresses do not open

Put `GEOIP,private,DIRECT` at the top of the rules.

## A group picks the wrong server

All automatic groups share one health check: the first `url` given and the shortest `interval`. `url-test`, `fallback` and `least-load` use at most the 16 fastest servers. See [Configs](../configs/).

## The browser asks for a proxy password

HTTP proxy authentication is on and the system proxy cannot pass the login. Turn it off or enter the login from the [local proxy](../local-proxy/) settings.

## TUN mode is unavailable

The reason is shown next to the switch. Requirements are listed in [Windows, Linux and macOS](../desktop/).

## No internet after disconnecting

On a computer press "Reset the system proxy". On Android check whether the system blocks connections without VPN, and use "Reset tunnel" if needed.

## How to move my settings

Create a backup in "Backup & Reset" and restore it on the other device. Restoring **replaces** settings, servers, subscriptions, configs and rules, and stops the active proxy. The file contains your server data, so do not share it.

## Where are the logs

Section "Logs": log level, core and access logs, retention period. Before sending logs, check them for your addresses and keys.

## Where to ask

In the Telegram channel [@skipi_public](https://t.me/skipi_public) or in [GitHub issues](https://github.com/ZloyRadetski/skipi-box/issues).
