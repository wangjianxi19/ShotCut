# ShotCut

ShotCut 视频剪辑 —— 素材丢进去，自动排序、卡点、转场排成一条成片草稿。Windows 电脑版 / 安卓版 / 华为版 / 苹果版源码，按平台分类存放。

## 目录

- `1-Windows电脑版/`：Electron 电脑版源码（主进程、界面、排版与导出逻辑）。
- `2-普通安卓版/`：安卓手机版 / 平板版 Web 套壳源码。
- `3-华为版/`：华为手机版 / 平板版 Web 套壳源码。
- `4-苹果版/`：iPhone / iPad 的 Web 套壳源码，以及 Xcode 工程（编译真 IPA 用）。

## 各平台说明

### Windows 电脑版

基于 Electron，源码可直接在电脑上跑；导出成片依赖内置的 ffmpeg。

### 安卓 / 华为版

界面是 Web 套壳（HTML + JS），用 WebView 打开本地页面。打包成 APK 需要安卓 SDK 与 JDK，按 `android-phone/build-apk.ps1` 这条链路出包。

### 苹果 / Mac 端

- iPhone、iPad 的工程是 iOS 工程，**必须在 Mac 上用 Xcode 编译**，Windows 上打不出真 IPA。
- 如果手上只有一台 Windows 电脑、又想在电脑里用 macOS 环境，可以先用 Windows 上的 macOS 虚拟机（Reims-Go，基于 QEMU + OpenCore）。
- 注意：这个虚拟机是装在 **Windows 电脑**上跑 macOS 的，**不能装在 iPhone 上**；iPhone 本身不能运行它。

Reims-Go 下载与说明：

- Releases 下载：https://github.com/Nwflower/Reims-Go/releases
- 项目主页：https://github.com/Nwflower/Reims-Go

> 本机使用，仅自用，不对外发布。
