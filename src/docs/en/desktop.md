---
title: "Windows, Linux and macOS"
desc: "System proxy and TUN mode, tray, autostart and command line control."
order: 2
group: app
---

On a computer SKIPI Core runs inside the application itself; no separate `xray.exe` is started. There are two ways to send traffic into the tunnel.

## System proxy

The "Use the system proxy" setting. While connected, SKIPI points the system proxy at its local address and restores the previous values after disconnecting. The HTTP proxy is enabled automatically.

- Only programs that respect the system proxy go through it.
- If the settings were changed outside SKIPI, it does not overwrite them.
- After a crash the previous values are restored on the next start. If something is left over, press "Reset the system proxy".
- On Linux, GNOME (`gsettings`) and KDE (`kwriteconfig`) are configured.
- A system proxy cannot pass a login. If HTTP proxy authentication is on, the browser will ask for it.

## TUN mode

All traffic of the computer goes through a virtual network interface, including programs that know nothing about proxies.

| System | Requirement |
|---|---|
| Windows | administrator rights; SKIPI offers to restart with a UAC prompt |
| Linux | NetworkManager granting your user `network-control` and `settings.modify.own` without a password prompt; root is not needed |
| macOS | the administrator password in a system dialog when the tunnel starts |

If the mode is unavailable, the reason is shown next to the switch in settings.

## Window and tray

The tray menu shows the current server and can connect or disconnect, turn TUN on or off, turn "Merge links" on or off along with each link, and exit.

- **Keep running when closed**: the window closes and frees its memory while the connection stays. Bring it back by starting SKIPI again or with `skipi://open`.
- **At login**: start SKIPI in the background.
- **On app launch**: connect to the active server right away.

## Command line and hotkeys

Starting SKIPI again passes the command to the running app, so you can bind it to a keyboard shortcut:

```
SKIPI --toggle
SKIPI --connect
SKIPI --disconnect
SKIPI skipi://close
```

Connect, disconnect, toggle and close work only with "External control" enabled, because any web page can send such a link. `--hidden` starts SKIPI without showing the window.

## Differences from Android

- There is no per-app list. `per-app-*` keys are kept in the profile but not applied. Split traffic with [rules](../routing/).
- There are no widgets, tile or broadcast commands.

## Troubleshooting

The logs settings let you open the log folder and view recent entries. If SKIPI says the core is not found, use the runtime recheck: it looks again for the SKIPI Core library and the `geoip.dat` and `geosite.dat` files.
