---
title: "Android 功能"
desc: "分应用代理、防泄漏、自动化、小组件与外部控制。"
order: 1
group: app
---

## 分应用代理

可以选择哪些应用走 VPN，共三种模式：

| 模式 | 走隧道的应用 |
|---|---|
| 全应用（`global`） | 全部应用 |
| 黑名单（`blacklist`） | 除所选应用外的全部 |
| 白名单（`whitelist`） | 仅所选应用 |

通用列表在“代理应用程序列表”中设置，某个配置专用的列表在“适用于此配置的应用程序”中设置。配置文件中写法如下：

```
[SKIPI]
per-app-mode = whitelist
per-app-package = org.telegram.messenger
per-app-package = org.mozilla.firefox
```

列表可以通过剪贴板复制和粘贴：第一行指定模式，之后每行一个包名。

```
mode=blacklist
org.telegram.messenger
org.mozilla.firefox
```

## 防泄漏

- **严格全隧道。** 所有应用都走隧道：应用排除项和 `DIRECT` 规则停用，`FINAL,DIRECT` 改为默认路由。已保存的配置不会被修改，关闭后恢复原状。到代理服务器本身的连接和初始 DNS 查询仍然直连。
- **Kill Switch。** 打开系统设置，请启用“始终开启的 VPN”和“屏蔽未使用 VPN 的连接”。

## 后台运行

- **自动连接**：应用启动时、开机时。
- **无缝网络切换**：系统在 Wi-Fi 与移动数据间切换时无需重启隧道。
- **WakeLock** 阻止手机休眠，耗电较高，仅在需要时开启。

## 网络自动化

位于“网络自动化与按需”。规则可针对移动网络、任意 Wi-Fi 或指定名称（SSID）的网络。动作：

- 总是连接指定服务器；
- 仅在 VPN 已开启时切换服务器；
- 断开 VPN。

读取 Wi-Fi 名称需要位置权限。

路由配置也可以在移动网络或 Wi-Fi 下自动启用：见[配置](../configs/)中的 `network-activation` 和 `network-transport`。

## 快捷开关与小组件

- 快捷设置开关用于开启和关闭隧道。
- 紧凑小组件切换隧道并显示速度。
- 控制面板小组件还可以切换配置和服务器。

## 外部控制

有两种方式，都由同一个设置“广播控制”开启，默认关闭。

**链接** `skipi://connect`、`skipi://disconnect`、`skipi://toggle` 和 `skipi://close`。

**广播命令**，用于 Tasker 等自动化工具。请发送显式广播：

| 字段 | 值 |
|---|---|
| 包名 | `com.radetski.skipi` |
| 类名 | `features.automation.BroadcastControlReceiver` |
| 启动 | `com.radetski.skipi.action.PROXY_START` |
| 停止 | `com.radetski.skipi.action.PROXY_STOP` |
| 切换 | `com.radetski.skipi.action.PROXY_TOGGLE` |

```
adb shell am broadcast -n com.radetski.skipi/features.automation.BroadcastControlReceiver -a com.radetski.skipi.action.PROXY_TOGGLE
```

需要已选中服务器。后台无法请求 VPN 权限，请先手动连接至少一次。
