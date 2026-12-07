---
title: "快速开始"
desc: "安装 SKIPI、添加服务器并首次连接。"
order: 1
group: start
---

SKIPI 是一个客户端，本身不提供服务器。你需要来自服务商或自建服务器的订阅链接或服务器配置。

## 安装

安装包在 [GitHub 发布页](https://github.com/ZloyRadetski/skipi-box/releases)。

| 系统 | 文件 | 说明 |
|---|---|---|
| Android 7.0 及以上 | `SKIPI-<abi>.apk` | 绝大多数手机用 `arm64-v8a`；另有 `armeabi-v7a`、`x86`、`x86_64` |
| Windows x64 | `SKIPI-windows-x64.msi` 或 `-portable.zip` | 安装程序未签名，SmartScreen 会提示 |
| Linux x64 | `.AppImage`、`.deb`、`.rpm`、`-portable.tar.gz` | 软件包安装到 `/opt/skipi` |
| macOS（Apple Silicon） | `SKIPI-macos-arm64.dmg` | 未签名、未公证，Gatekeeper 会提示 |

不确定该下载哪个 APK？`SKIPI-universal.apk` 适用于所有手机，但体积更大。

## 添加服务器

- **订阅。** 填入订阅地址，服务器列表会自动更新。见[订阅](../subscriptions/)。
- **剪贴板或文件。** “从剪贴板导入”和“从文件导入”支持服务器链接、Base64、Clash 和 Mihomo YAML、WireGuard 与 AmneziaWG 的 `.conf`、Xray JSON。
- **二维码或链接。** 来自外部的链接在添加前需要确认。
- **手动添加。** VLESS、VMess、Trojan、Shadowsocks、Hysteria 2、MASQUE、NaiveProxy、WireGuard、AmneziaWG、SOCKS、HTTP，或你自己的 Xray JSON 配置。

可以把服务器组合成自动选择节点的**策略组**，或由两个及以上节点组成的**代理链**。

在列表中可以同时选中多个服务器，一次性测延迟、置顶或删除。置顶的服务器始终排在最上面。多选和置顶将在 0.5.2 之后的版本中提供。

<figure class="doc-shot">
<img src="../../../shots/server_list.webp" alt="订阅中的服务器及其延迟" width="640" height="1428" loading="lazy" decoding="async" />
<figcaption>订阅中的服务器及其延迟</figcaption>
</figure>

## 连接

1. 在主界面选择服务器。
2. 点击连接按钮。
3. Android 首次连接时系统会请求 VPN 权限，没有该权限无法建立隧道。
4. 在电脑上选择流量接管方式：系统代理或 TUN 模式。见 [Windows、Linux 与 macOS](../desktop/)。

<figure class="doc-shot">
<img src="../../../shots/main_classic_view.webp" alt="SKIPI 主界面：连接状态与服务器列表" width="640" height="1428" loading="lazy" decoding="async" />
<figcaption>SKIPI 主界面：连接状态与服务器列表</figcaption>
</figure>

## 检查结果

打开“IP 信息”：显示的地址应为服务器地址。设置中还有测速和 DNS 泄漏测试。节点延迟可直接在列表中测试。

<figure class="doc-shot">
<img src="../../../shots/tools.webp" alt="设置中的工具：测速、DNS 泄漏测试、IP 信息、可访问性检测" width="640" height="1428" loading="lazy" decoding="async" />
<figcaption>设置中的工具：测速、DNS 泄漏测试、IP 信息、可访问性检测</figcaption>
</figure>

## 接下来

- 决定哪些流量走代理、哪些直连：[路由](../routing/)。没有规则时所有流量走代理（`FINAL,PROXY`）。
- 在 Android 上选择哪些应用走隧道：[Android 功能](../android/)。
- 更新通道：稳定版，或包含预发布版本的 Nightly。开关“通过代理下载更新”决定检查和下载更新是否走隧道，默认开启。
- 如果某个网站打不开，运行[可访问性检测](../checker/)：它会显示网络是否封锁了该网站，以及哪些服务器能打开它。
- 在“备份与重置”中创建备份。

要找某项设置，最快的方法是用设置页顶部的搜索。

<figure class="doc-shot">
<img src="../../../shots/routing_rules.webp" alt="SKIPI 中的路由规则" width="640" height="1428" loading="lazy" decoding="async" />
<figcaption>SKIPI 中的路由规则</figcaption>
</figure>
