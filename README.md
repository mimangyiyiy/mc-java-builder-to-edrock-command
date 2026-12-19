# 我的世界建筑转指令导入

一个**纯前端、免安装**的在线工具：把 Minecraft 的 `.schematic` / `.litematic` 建筑文件，一键转换成游戏内可执行的命令方块指令序列，并支持在本机浏览器里 **3D 预览**建筑。所有转换都在你的浏览器本地完成，文件不会上传到服务器。

> 非官方社区工具，与 Mojang Studios 无任何从属关系。Minecraft 是 Mojang Studios 的商标。

## 功能特性

- **建筑转指令**：支持 `.schematic` 与 `.litematic` 两种常见格式，自动生成命令方块指令序列。
- **双模式生成**：双盔甲架 / 单盔甲架两种扫描模式，可选倾斜建筑，适配不同搭建需求。
- **本地 3D 预览**：基于 DeepSlate + Three.js，在浏览器内渲染建筑，可旋转、缩放、漫游。
- **敏感词过滤**：内置可编辑词表，自动过滤数字/日期/IP/网址等规则，保障导出内容干净。
- **完全本地运行**：基于 Pyodide（浏览器内 Python），首次加载后浏览器缓存内核，之后可离线使用。
- **PWA 支持**：可安装到桌面，支持版本更新提示（用户确认后才切换新版本）。
- **新手引导**：内置三步上手说明，零基础也能快速使用。

## 快速开始

本项目是纯静态站点，无需构建，直接用任意静态服务器打开即可：

```bash
cd "网页--备份"
python -m http.server 8300 --bind 0.0.0.0
```

浏览器访问：<http://127.0.0.1:8300/index.html>

> 不能直接用 `file://` 打开：Pyodide 内核与 ES Module 需要通过 HTTP 协议加载。

首次打开会下载 Python 内核（约 10MB），进度条走完即就绪，之后由浏览器缓存。

## 目录结构

```
.
├── index.html          主页面（含 SEO 元信息、结构化数据、语义化页脚）
├── app.js              核心逻辑：文件解析、指令生成、3D 预览、UI 交互
├── mount.js            OreUI 组件挂载（Vue 3 + mcui-oreui）
├── style.css           页面视觉样式（令牌化，无硬编码颜色）
├── design-system.css   设计规范令牌与基础样式
├── pwa.js / sw.js      PWA 注册、版本检测与更新流程
├── manifest.json       离线缓存资源清单
├── version.json        版本号与更新日志
├── converter.py        Python 转换内核（Pyodide 加载）
├── lib/                第三方依赖（Vue、Three.js、DeepSlate、mcui-oreui 2.0）
├── pyodide/            Pyodide 运行时
├── LICENSE             MIT 许可证 + 第三方声明
├── robots.txt          搜索引擎抓取规则
└── sitemap.xml         站点地图
```

## 部署与 SEO

部署到正式域名后，需要把项目里的 `**__SITE_ORIGIN__**` 占位符替换为你的站点根地址（不带结尾斜杠），涉及以下位置：

- `index.html`：`<link rel="canonical">`、`og:url`、`og:image`、`twitter:image`、JSON-LD 中的 `url`
- `robots.txt`：`Sitemap:` 一行
- `sitemap.xml`：`<loc>` 一行

例如你的域名是 `https://mc.example.com`，则替换为 `https://mc.example.com`。

替换后建议提交站点地图到主流搜索引擎以加快收录：

- 必应：<https://www.bing.com/webmasters>（提交 sitemap.xml）
- 谷歌：<https://search.google.com/search-console>（提交 sitemap.xml）
- 百度：<https://ziyuan.baidu.com>（普通收录 / sitemap）

后端说明：`/api/visit` 访问计数接口需要 Cloudflare Workers（项目含 `wrangler.toml` 配置）；纯静态部署时该接口不可用，不影响核心功能。

## 技术栈

- **Vue 3** + **mcui-oreui 2.0**（Minecraft 基岩版风格组件库）
- **Pyodide**（浏览器内 Python 运行时）
- **DeepSlate** + **Three.js**（体素解析与 3D 渲染）
- **Service Worker**（PWA 离线与版本更新）

## 致谢与许可

- 本站代码：[MIT License](LICENSE) © 2026 小逸罒不迷茫
- 界面组件：[mcui-oreui](https://github.com/ShenYuanOR/mcui-oreui) © ShenYuanOL，MIT 许可
- 设计语言：[OreUI](https://github.com/Spectrollay-OreUI/OreUI) © Spectrollay，MIT 许可
- 作者主页：[小逸罒不迷茫 · B站](https://space.bilibili.com/3546638146603426)

依赖库各自遵循其原始许可证，详见 [LICENSE](LICENSE) 的 Third-party components 部分。
