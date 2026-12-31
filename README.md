# CA-X · 自托管应用

[中文首页](https://ca-x.github.io/) · [English site](https://ca-x.github.io/en/) · [English README](README.en.md)

CA-X 的双语应用目录。选择产品图片或名称，阅读介绍、查看完整界面；选择「官网」，直接前往该产品对应语言的网站。

| 应用 | 用途 | 站内介绍 | 产品官网 |
| --- | --- | --- | --- |
| 月白 Lune | 家庭影视中心 | [月白介绍](https://ca-x.github.io/lune/) | [月白官网](https://ca-x.github.io/lune-web/) |
| 韵声 Yunn | 私人音乐播放器 | [韵声介绍](https://ca-x.github.io/yunn/) | [韵声官网](https://ca-x.github.io/yunn-web/) |
| 探径 MoleAPI | API 调试与测试工作台 | [探径介绍](https://ca-x.github.io/moleapi/) | [探径官网](https://ca-x.github.io/moleapi-web/) |
| 私屿 Bitbit | 个人网盘 | [私屿网盘介绍](https://ca-x.github.io/bitbit/) | [私屿官网](https://ca-x.github.io/bitbit-web/) |
| 鸣枢 MingHub | EasyTier 异地组网控制台 | [鸣枢介绍](https://ca-x.github.io/minghub/) | [鸣枢官网](https://ca-x.github.io/minghub-web/) |
| 雁字 Anser | 通知中心 | [雁字介绍](https://ca-x.github.io/anser-app/) | [雁字官网](https://ca-x.github.io/anser/?lang=zh-CN) |

## 本地运行

使用 Node.js 22.23.4 或更高版本（建议 24 LTS）和 npm。从站点根目录运行：

```sh
npm ci
npm run dev
```

打开终端给出的本地地址。中文首页在 `/`，英文首页在 `/en/`。介绍页分别位于 `/<slug>/` 和 `/en/<slug>/`，切换语言会保留当前产品。

## 测试与构建

- `npm test` 依次执行 Astro 类型检查、静态构建和产物测试，覆盖页面、双语链接、SEO、图片和站点地图。无需浏览器，也不请求产品站。
- `npm run build` 只构建，输出到 `dist/`。运行 `npm run preview` 可在本地预览产物。
- 浏览器测试单独运行。先完成构建，再执行下列命令。已有兼容的 Chromium 时，可设置 `CHROMIUM_PATH` 指向可执行文件，跳过安装。

```sh
npx playwright install chromium --only-shell
npm run test:browser
```

Playwright 会在本地启动临时预览服务，检查明暗外观、不同屏宽、放大文字、键盘导航、禁用 JavaScript 时的链接和 axe 可访问性规则。

## 内容和素材

`src/catalog.ts` 管理双语文字、截图、产品状态和链接。`src/pages/` 用同一份目录生成静态页面和 `sitemap.xml`。产品官网链接使用当前域名下的 `/<slug>-web/` 和 `/<slug>-web/en/`，雁字例外，使用 `/anser/?lang=zh-CN` 和 `/anser/?lang=en`。本地预览不包含这些独立站点。应用截图在 `src/assets/`，图标和插画在 `public/`。站点不依赖客户端脚本、外部字体服务或统计服务。

月白演示片库中的影像来自 [NASA](https://images.nasa.gov/)。站点在本地提供 Manrope 拉丁字形，许可见 [SIL OFL 1.1](public/Manrope-LICENSE.txt)。
