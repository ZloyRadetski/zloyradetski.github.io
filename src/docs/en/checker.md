---
title: "Site checker"
desc: "Which sites your network blocks and which servers a service works through."
order: 5
group: app
---

> Arrives in the release after 0.5.2.

The checker is in the settings, under "Site checker". It answers two questions: how your network filters sites, and which services work through the current connection. It runs on Android and on desktop.

## Running a check

1. Pick a country: Russia, Iran or China. The lists of control sites depend on it.
2. Tap "Check".

With the VPN on, SKIPI opens each site twice: directly and through the tunnel. With the VPN off, only the direct connection is checked.

> Trying blocked sites directly is visible to your provider.

<figure class="doc-shot">
<img src="../../../shots/checker.webp" alt="The site checker before a run" width="640" height="1428" loading="lazy" decoding="async" />
<figcaption>The site checker before a run</figcaption>
</figure>

## Reading the result

From the direct connections SKIPI draws a conclusion about the network:

| Verdict | What opens directly |
|---|---|
| No blocking found | local, foreign and known blocked sites |
| Blacklists | foreign sites open, known blocked ones do not |
| Looks like whitelists | only sites inside the country |
| No internet | nothing |
| Unclear | foreign sites open, local ones do not |

Below the verdict is a score such as "local 6/6 · foreign 6/6 · blocked 0/6". "Sites in detail" lists each site in a "Direct" and a "VPN" column and says where it failed:

| Reason | What happened |
|---|---|
| DNS | the name did not resolve |
| No connection | the server did not accept the connection |
| TLS | the connection dropped during the handshake, likely blocked by site name |
| HTTP error | the site answered with an error |
| Cut off mid-answer | the answer started and then stopped |
| No answer in time | the timeout ran out |

On desktop in TUN mode the direct path is checked only by connecting, so blocking by site name does not show up there.

## Services

A separate block shows whether ChatGPT, Gemini, Claude, YouTube, Instagram, Telegram, Netflix and Spotify work through the current connection. Each gets one of three statuses: "Works", "Not in this region" or "Does not open".

Answers 403, 429 and 503 count as the service being reachable, unless the page says it is blocked in your region. Answer 451 means "not in this region".

## Finding a server

If a service does not work, tap "Find a server with ..." or "Find a server where it works...". Choose what must work and where to search: among the servers you selected, or among all of them. SKIPI checks 8 servers at a time, waits up to 5 seconds for each and retries a hanging request once. You can connect to a server it finds right away: it gets selected in the list, and a running tunnel switches to it.

## Site lists

Under "Lists" the sites are split into groups: local, foreign, known blocked and your own addresses. You can turn a site off, pin it or add your own. Changes are kept separately for each country. A pinned site is unpinned with a long press or a right click.

An entry can be a domain (opened over HTTPS), a full link or an IP address with a port (then only the TCP connection is checked).

The lists ship with the app. SKIPI downloads newer ones from the [repository](https://github.com/ZloyRadetski/skipi-box/tree/main/checker-lists) and uses them only if their version is higher than the built-in one.
