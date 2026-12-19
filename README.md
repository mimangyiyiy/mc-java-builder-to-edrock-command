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

## 部署到 GitHub + 自定义域名

站点已配置正式域名 `https://api-yiyizhuyehahaha.zh.kg`（`CNAME` 文件、`index.html` 的 canonical/OG/Twitter/JSON-LD、`robots.txt`、`sitemap.xml` 均已写入）。仓库根目录的 `.nojekyll` 用于关闭 Jekyll 处理，保证 `lib/`、`pyodide/` 等下划线目录正常发布。

### 方案 A（推荐）：GitHub 存源码 + Cloudflare Pages 托管

本项目自带 Cloudflare Pages 的后端函数（`functions/` 提供 `/api/visit` 访问统计、`/api/share` 在线分享），GitHub Pages 纯静态托管无法运行这些函数。若想保留全部功能：

1. GitHub 新建仓库（建议公开），本地执行：
   ```bash
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git branch -M main
   git push -u origin main
   ```
2. 登录 Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git，选中该仓库。
3. 构建配置留空（纯静态，构建输出目录为 `.`）。
4. **绑定 KV namespace**（访问统计与在线分享依赖它）：进入本项目 → Settings → Functions → KV namespace bindings → Add binding：
   - Variable name 填 `PREVIEWS`（必须与 `functions/` 代码里的名字一致）
   - KV namespace 选你事先创建好的那个（Cloudflare Dashboard → Workers & Pages → KV → Create namespace）
   - 绑定后**重新部署**一次（Deployments → 最新一次 → Retry），函数才能读到绑定。
   - KV 的 ID 只保存在 Cloudflare 后台，仓库里的 `wrangler.toml` 不含任何 ID——本地用 `wrangler pages dev` 调试时，可用 `--kv PREVIEWS` 参数临时指定，同样无需写死 ID。
5. Settings → Custom domains → 添加 `api-yiyizhuyehahaha.zh.kg`，按提示到域名 DNS 处添加 CNAME 记录指向 `<项目>.pages.dev`。
6. 以后每次 `git push`，Cloudflare 自动重新部署。

> 安全说明：`PREVIEWS` 这个 KV 里只存放 10 分钟过期的分享页与访问计数，不含任何用户隐私。即使有人知道 namespace 的 ID，也无法在拿到你 Cloudflare 账号凭证前读写它——真正需要保密的是 Cloudflare API Token，而不是 KV ID。本项目已把 ID 从仓库与 Git 历史中移除，绑定改在后台完成。

### 方案 B：纯 GitHub Pages（静态，无后端 API）

1. 按方案 A 第 1 步把源码推送到 GitHub。
2. 仓库 Settings → Pages → Build and deployment：Source 选 `Deploy from a branch`，Branch 选 `main` / `/ (root)`，保存。
3. 同页 Custom domain 填入 `api-yiyizhuyehahaha.zh.kg` 保存（仓库内 `CNAME` 文件已存在，内容需与此处一致）。
4. 到域名 DNS 管理处添加解析：
   - 根域/子域用 `CNAME` 记录指向 `<你的用户名>.github.io`；若该域名是根域且不支持 CNAME，用 4 条 `A` 记录指向 `185.199.108.153` / `109.153` / `110.153` / `111.153`。
5. 勾选 `Enforce HTTPS`。

> 注意：方案 B 下 `/api/visit` 访问计数、`/api/share` 在线分享不可用（前端已做降级：访问数徽章自动隐藏，分享会提示需要后端）。建筑转指令、3D 预览等核心功能完全不受影响。

### SEO 收录

部署后提交站点地图以加快收录：

- 必应：<https://www.bing.com/webmasters>（提交 sitemap.xml）
- 谷歌：<https://search.google.com/search-console>（提交 sitemap.xml）
- 百度：<https://ziyuan.baidu.com>（普通收录 / sitemap）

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
