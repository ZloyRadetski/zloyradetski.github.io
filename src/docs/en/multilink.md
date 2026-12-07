---
title: "Link merging"
desc: "Wi-Fi, Ethernet, mobile data and a phone hotspot at the same time."
order: 4
group: app
---

If a device has several internet connections, SKIPI can use all of them at once. New connections are spread across the links: Wi-Fi, Ethernet, a phone hotspot, mobile data. The setting is under "Link merging" and is off by default.

<figure class="doc-shot">
<img src="../../../shots/multilink.webp" alt="Link merging settings" width="640" height="1428" loading="lazy" decoding="async" />
<figcaption>Link merging settings</figcaption>
</figure>

## What it gives you

One connection always stays on one link. So speeds add up where there are many connections: download managers, torrents, a browser with lots of tabs. A single-stream download will not get faster.

Merging works only while SKIPI is connected.

## Links

Links appear in the list once you connect. Each shows its state ("online", "checking", "no internet"), current speed and number of connections. On desktop the list leaves out VPN, virtual and tunnel adapters, and adapters without internet access. They are folded into one "Skipped adapters" row.

For each link you can set:

| Setting | What it does |
|---|---|
| Use this link | a link that is off gets no connections |
| Name | your own name instead of the system one, shown only in SKIPI |
| Speed limit | a cap in Mbit/s; empty or 0 means no limit |
| Fixed share | without it the share follows the measured speed. A link with share 2 gets twice as many connections as a link with share 1 |
| Phone hotspot | such a link is checked less often and gets no single connections, so the phone's radio gets some rest |

SKIPI recognises some phones on its own. If yours was not recognised, mark the link by hand.

## Cooling down phones

Under constant load a phone heats up and starts throttling by itself. "Cool down phones" limits it in advance: after 3 minutes of heavy load the phone's speed drops to 20 Mbit/s until it cools down. You can set your own value in "Cool-down speed".

## Internet check

SKIPI checks from time to time whether each link reaches the internet. By default it connects to `1.1.1.1` and `8.8.8.8`. If your network blocks them, enter your own addresses as `ip:port`, separated by commas, with IPv6 in square brackets:

```
77.88.8.8:443, [2a02:6b8::feed:0ff]:443
```

## Android

On Android, Wi-Fi and mobile data are merged. Normally the system keeps only one network up and lets mobile data sleep while Wi-Fi works. While merging is on, SKIPI asks Android to keep both connected. That costs mobile data and battery, so turn merging on only when you need it.

## Desktop

On Windows, Linux and macOS you can turn merging and each link on and off from the tray menu. Changing these settings does not reconnect the tunnel.

Link merging is based on net-merge by Rohit Mahto (MIT licence).
