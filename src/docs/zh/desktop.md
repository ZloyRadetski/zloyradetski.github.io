---
title: "Windows、Linux 与 macOS"
desc: "系统代理与 TUN 模式、托盘、自启动和命令行控制。"
order: 2
group: app
---

在电脑上，SKIPI Core 运行于应用进程内部，不会启动单独的 `xray.exe`。让流量进入隧道有两种方式。

## 系统代理

对应设置“使用系统代理”。连接期间 SKIPI 将系统代理指向本地地址，断开后恢复原值，并自动启用 HTTP 代理。

- 只有遵循系统代理的程序才会走代理。
- 如果设置在 SKIPI 之外被修改，SKIPI 不会覆盖。
- 异常退出后，下次启动时会恢复原值。若仍有残留，请点击“重置系统代理”。
- Linux 上配置 GNOME（`gsettings`）和 KDE（`kwriteconfig`）。
- 系统代理无法传递账号。若开启 HTTP 代理认证，浏览器会要求输入。

## TUN 模式

电脑的全部流量经由虚拟网卡，包括不支持代理的程序。

| 系统 | 要求 |
|---|---|
| Windows | 管理员权限；SKIPI 会提示以 UAC 方式重启 |
| Linux | NetworkManager 允许当前用户免密码使用 `network-control` 和 `settings.modify.own`；不需要 root |
| macOS | 启动隧道时在系统对话框中输入管理员密码 |

若该模式不可用，设置开关旁会显示原因。

## 窗口与托盘

托盘菜单可以连接或断开、开关 TUN、退出。

- **关闭后在后台运行**：窗口关闭并释放内存，连接保持。再次启动 SKIPI 或使用 `skipi://open` 可唤回窗口。
- **登录时**：登录系统后在后台启动 SKIPI。
- **应用启动时**：直接连接当前服务器。

## 命令行与快捷键

再次启动会把命令交给正在运行的实例，因此可以绑定到快捷键：

```
SKIPI --toggle
SKIPI --connect
SKIPI --disconnect
SKIPI skipi://close
```

连接、断开、切换和关闭仅在开启“外部控制”时生效，因为任何网页都能发送这类链接。使用 `--hidden` 启动时不显示窗口。

## 与 Android 的区别

- 没有分应用列表。配置中的 `per-app-*` 键会保留但不生效，请用[规则](../routing/)分流。
- 没有小组件、快捷开关和广播命令。

## 排查问题

日志设置中可打开日志文件夹并查看最近记录。若提示找不到核心，请重新检查运行环境：应用会再次查找 SKIPI Core 库以及 `geoip.dat`、`geosite.dat`。
