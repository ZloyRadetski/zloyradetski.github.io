---
title: "Android features"
desc: "Split tunneling, leak protection, automation, widgets and external control."
order: 1
group: app
---

## Split tunneling

You can choose which apps go through the VPN. There are three modes:

| Mode | What uses the tunnel |
|---|---|
| All apps (`global`) | every app |
| Blacklist (`blacklist`) | everything except the selected apps |
| Whitelist (`whitelist`) | only the selected apps |

The shared list is set in "Proxy app list", and a per-profile set in "Apps for this configuration". In the profile file it looks like this:

```
[SKIPI]
per-app-mode = whitelist
per-app-package = org.telegram.messenger
per-app-package = org.mozilla.firefox
```

The list can be copied and pasted through the clipboard: the first line sets the mode, then one package ID per line.

```
mode=blacklist
org.telegram.messenger
org.mozilla.firefox
```

## Leak protection

- **Strict full tunnel.** Every app goes through the tunnel: app exclusions and `DIRECT` rules are switched off, and `FINAL,DIRECT` is replaced by the normal route. The saved profile is not changed, and everything returns when you turn the setting off. The connection to the proxy server itself and the initial DNS lookup still go directly.
- **Kill Switch.** Opens Android settings, where you enable "Always-on VPN" and "Block connections without VPN".

## Running in the background

- **Auto-connect** on app launch and on device boot.
- **Seamless network roaming**: Android moves between Wi-Fi and mobile data without restarting the tunnel.
- **WakeLock** keeps the phone awake. It drains the battery quickly, so enable it only if you need it.

## Network automation

Section "Network Automation & On-Demand". A rule applies to mobile data, any Wi-Fi or a specific network name (SSID). Actions:

- always connect the chosen server;
- switch server only if the VPN is already on;
- disconnect the VPN.

Android requires location permission to read the Wi-Fi network name.

A routing profile can also activate itself on mobile data or Wi-Fi: see `network-activation` and `network-transport` in [Configs](../configs/).

## Tile and widgets

- The quick settings tile turns the tunnel on and off.
- The compact widget toggles the tunnel and shows the speed.
- The control widget also switches the config and the server.

## External control

There are two ways, both off by default.

**Links** `skipi://connect`, `skipi://disconnect` and `skipi://toggle` work when "External control" is enabled.

**Broadcasts** for Tasker and other automation apps work when "Broadcast control" is enabled. Send an explicit broadcast:

| Field | Value |
|---|---|
| Package | `com.radetski.skipi` |
| Class | `features.automation.BroadcastControlReceiver` |
| Start | `com.radetski.skipi.action.PROXY_START` |
| Stop | `com.radetski.skipi.action.PROXY_STOP` |
| Toggle | `com.radetski.skipi.action.PROXY_TOGGLE` |

```
adb shell am broadcast -n com.radetski.skipi/features.automation.BroadcastControlReceiver -a com.radetski.skipi.action.PROXY_TOGGLE
```

A server must be selected. VPN permission cannot be requested from the background, so connect by hand at least once first.
