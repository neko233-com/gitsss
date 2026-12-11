# git-next 下载与安装

打开 [git-next 下载页](../site/git-next.html)。页面根据浏览器提供的系统和处理器架构推荐安装包，点击主按钮即可下载。Windows 默认推荐 x64 系统级 MSI。浏览器无法确认 macOS 或 Linux 的架构时，会打开该系统的平台标签，供手动选择。关闭 JavaScript 时，所有平台的链接仍可用。

## Git 教学

顶部的 [Git 教学](../site/git-next-tutorial.html) 提供可复制的练习命令，覆盖初始化、第一次提交、分支合并、远端协作和取消暂存。可以从下载页直接打开，也可以分享任意章节的链接。

## v0.5.1 安装包

| 平台 | 文件 | 安装范围 |
| --- | --- | --- |
| Windows x64 | `git-next-0.5.1-go-windows-x64.msi` | 系统级，需要管理员权限 |
| macOS Apple 芯片 | `git-next-0.5.1-go-macos-arm64.tar.gz` | 由安装目录决定 |
| macOS Intel 芯片 | `git-next-0.5.1-go-macos-x64.tar.gz` | 由安装目录决定 |
| Linux ARM64 | `git-next-0.5.1-go-linux-arm64.tar.gz` | 由安装目录决定 |
| Linux x64 | `git-next-0.5.1-go-linux-x64.tar.gz` | 由安装目录决定 |

下载页直链固定到 [v0.5.1 正式发布](https://github.com/neko233-com/git-next/releases/tag/v0.5.1)。使用同一发布的 [SHA256SUMS](https://github.com/neko233-com/git-next/releases/download/v0.5.1/SHA256SUMS) 校验下载文件，通过 [GitHub Release](https://github.com/neko233-com/git-next/releases/latest) 查看最新发布。

## Windows

v0.5.1 提供未签名的 x64 系统级 MSI，载荷为 Go 命令行客户端。安装程序将 git-next 的 `bin` 目录加入系统 PATH。安装完成后，重新打开终端并检查 Git 的路径与版本。

```powershell
where.exe git
git --version
```

## macOS 和 Linux

macOS 可在「关于本机」查看芯片，Linux 可运行 `uname -m`。校验并解压对应包，将 `bin/git` 安装到 PATH 上的目录。

```sh
command -v git
git --version
```

更多安装和卸载选项见 [v0.5.1 安装说明](https://github.com/neko233-com/git-next/blob/v0.5.1/docs/INSTALLATION.md)。git-next 使用熟悉的 Git 命令，支持范围见 [兼容性清单](https://github.com/neko233-com/git-next/blob/v0.5.1/docs/COMPATIBILITY.md)。

## Git-Terminal

[Git-Terminal](https://github.com/neko233-com/git-terminal) 独立发布，提供 SSH、SFTP 和 Linux 监控。其 v0.2.0 组合包内含 git-next 0.3.0。需要该组合包时，从 [Git-Terminal 发布页](https://github.com/neko233-com/git-terminal/releases/tag/v0.2.0) 选择对应架构和安装范围。
