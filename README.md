# WLai

**把镜头讲清楚，不让模型猜。**

WLai 是一个本地优先的 AI 视频导演工作台。可以从剧本生成资产提示词，用画布助手按集整理分镜，按场查看和核对原稿。

这个仓库提供**安装包下载**和**产品主页**。

- [WLai 官网](https://duanjuju.github.io/WLaiRelease/)
- [下载 v0.1.1](https://duanjuju.github.io/WLaiRelease/#download) · [更新日志](WLai-v0.1.1-changelog.md) · [分享二维码卡片](https://duanjuju.github.io/WLaiRelease/assets/wlai-share-card.png)

## 下载

| 系统 | GitHub 源站 | CDN 加速 |
| --- | --- | --- |
| Windows x64 | [下载](https://github.com/duanjuju/WLaiRelease/releases/download/v0.1.1/WLai-win-x64-v0.1.1.exe) | [下载](https://ghproxy.net/https://github.com/duanjuju/WLaiRelease/releases/download/v0.1.1/WLai-win-x64-v0.1.1.exe) |
| macOS Apple Silicon（M 系列） | [下载](https://github.com/duanjuju/WLaiRelease/releases/download/v0.1.1/WLai-mac-arm64-v0.1.1.dmg) | [下载](https://ghproxy.net/https://github.com/duanjuju/WLaiRelease/releases/download/v0.1.1/WLai-mac-arm64-v0.1.1.dmg) |
| macOS Intel | [下载](https://github.com/duanjuju/WLaiRelease/releases/download/v0.1.1/WLai-mac-x64-v0.1.1.dmg) | [下载](https://ghproxy.net/https://github.com/duanjuju/WLaiRelease/releases/download/v0.1.1/WLai-mac-x64-v0.1.1.dmg) |

升级时请先退出 WLai，再下载对应系统的安装包并按提示安装。每个安装包的 SHA-256 校验值可在 [GitHub Release](https://github.com/duanjuju/WLaiRelease/releases/tag/v0.1.1) 查看。

发布新版本时，更新 `index.html` 中的版本号、三个平台的实际文件名及 GitHub/CDN 下载链接，并同步本页；官网地址和二维码指向固定 Pages 主页，不随版本变化。CDN 加速是第三方服务，不保证持续可用，失效时使用 GitHub 源站链接。

```bash
# macOS / Linux
shasum -a 256 WLai-mac-arm64-v0.1.1.dmg
```

```powershell
# Windows
Get-FileHash .\WLai-win-x64-v0.1.1.exe -Algorithm SHA256
```

将输出值与 GitHub Release 页面对应安装包的 SHA-256 摘要比较。

## 工作流

- **资产生成**：从剧本梳理人物、场景和道具，整理可供镜头复用的素材。
- **画布助手**：按集整理分镜和镜头节点，查看画面并调整提示词。
- **剧本查看**：在场次目录和全文之间切换，在画布里查看、缩放和收起剧本窗口。

## 数据与隐私

WLai 不把项目素材上传到自己的服务器。使用在线模型生成时，相关内容会发送到你自己配置的模型服务，请按所选服务商的条款使用。

## 反馈

请在本仓库的 [Issues](https://github.com/duanjuju/WLaiRelease/issues) 提交问题，并写明系统版本、WLai 版本和复现步骤。不要在 Issue 中贴账号、API Key 或 Cookie。
