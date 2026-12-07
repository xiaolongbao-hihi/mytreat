# MyTreat

中英双语数字礼券：制作邀请、打开信封、选择活动、兑换与邮件预览。

**版本 0.5** · [在线演示 ↗](https://xiaolongbao-hihi.github.io/mytreat/) · [下载完整原始版本](MyTreat_v0.5.zip) · [详细使用说明](使用说明.md)

## 预览说明

在线演示使用 v0.5 原有独立 HTML。静态页面不发送真实邮件；真实 SMTP 邮件服务需在本机配置并运行 Python 后端。

## 项目结构

`MyTreat_Demo.html` 为独立演示；`source/dist/` 为网页与字体；`source/server.py` 为 Python 后端；`Font-License.txt` 为字体许可。

`docs/` 为 GitHub Pages 演示；`tools/` 为从原始压缩包展开源码及准备演示的脚本。原始源码和使用说明保留在仓库中。

## 运行

双击 `MyTreat_Demo.html` 可本地预览；如需真实邮件服务，在 `source/` 根据 `.env.example` 配置本机 `.env`，运行 `python3 server.py`，访问 `http://127.0.0.1:4173/`。私密配置和数据库不应提交到仓库。
