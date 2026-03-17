# 生态大米网站任务分解

## 执行顺序总览

```mermaid
flowchart TD
    T0[T0 项目初始化] --> T1[T1 全局基础样式]
    T1 --> T2[T2 导航栏]
    T2 --> T3[T3 Hero 区块]
    T3 --> T4[T4 产品介绍区块]
    T4 --> T5[T5 种植基地图库]
    T5 --> T6[T6 为什么选择我们]
    T6 --> T7[T7 页脚]
    T7 --> T8[T8 JavaScript 行为]
    T8 --> T9[T9 整体联调与收尾]
    T9 --> T10[T10 占位内容替换]
```

---

## T0 · 项目初始化

**目标：** 创建项目文件骨架，建立文件引用关系

| # | 操作 | 产出 |
|---|------|------|
| T0-1 | 创建 `index.html`，写入 HTML5 文档结构（`<!DOCTYPE>`、`<head>`、`<body>`） | `index.html` |
| T0-2 | 在 `<head>` 中设置 `charset`、`viewport`、`<title>`、`<link>` 引用 `style.css` | `index.html` head 完整 |
| T0-3 | 创建 `style.css`，写入 `:root` CSS 变量声明 | `style.css` 变量层 |
| T0-4 | 创建 `script.js`，写入空文件占位 | `script.js` |
| T0-5 | 在 `index.html` `</body>` 前引入 `<script src="script.js">` | 文件引用完整 |

**验收：** 浏览器打开 `index.html` 无报错，空白页面正常加载

---

## T1 · 全局基础样式

**目标：** 建立 CSS 变量、reset、通用工具类

| # | 操作 | 涉及文件 |
|---|------|----------|
| T1-1 | 写入 `:root` 变量：`--color-primary`、`--color-footer`、`--color-bg-feature` 等 8 个变量 | `style.css` |
| T1-2 | 写入 CSS reset：`* { box-sizing: border-box; margin: 0; padding: 0; }` | `style.css` |
| T1-3 | 设置 `body` 字体栈（PingFang SC / Microsoft YaHei / system-ui）、`color`、`line-height` | `style.css` |
| T1-4 | 写入通用工具类：`.section-header`（居中标题容器）、`.btn-primary`、`.btn-outline` | `style.css` |
| T1-5 | 写入通用区块间距：`section { padding: var(--section-padding); }` | `style.css` |

**验收：** 按钮样式、标题样式在浏览器 DevTools 中可正常检查

---

## T2 · 导航栏

**目标：** 实现固定顶部导航，含品牌名与锚点链接

| # | 操作 | 涉及文件 |
|---|------|----------|
| T2-1 | 在 `index.html` `<body>` 顶部写入 `<nav>` 结构：`.nav-brand`（SVG叶子图标 + 品牌名占位）+ `.nav-links`（4个 `<a>` 链接） | `index.html` |
| T2-2 | 在 `style.css` 写入 `nav` 样式：`position: fixed`、`top: 0`、`width: 100%`、`z-index: 100`、Flexbox 两端对齐、白色背景 | `style.css` |
| T2-3 | 写入 `.nav-links a` 样式：颜色、间距、`hover` 下划线效果 | `style.css` |
| T2-4 | 写入 `nav.scrolled` 样式：`box-shadow` 加深，过渡动画 `transition: box-shadow 0.3s` | `style.css` |
| T2-5 | 为 `<body>` 添加 `padding-top` 避免导航栏遮挡内容 | `style.css` |

**验收：** 导航栏固定在顶部，4个链接可见，hover 有反馈

---

## T3 · Hero 区块

**目标：** 全屏背景图 + 遮罩 + 居中文字 + 购买按钮

| # | 操作 | 涉及文件 |
|---|------|----------|
| T3-1 | 在 `index.html` 写入 `<section id="hero">` 结构：`.hero-overlay` > `.hero-content` > `<h1>`、`<p>`、`<a class="btn-buy">` | `index.html` |
| T3-2 | 填入 Hero 占位文字：主标题"来自大自然的馈赠"、副标题（占位）、按钮文字"立即购买" | `index.html` |
| T3-3 | 在 `style.css` 写入 `#hero` 样式：`background-image` 引用 `images/截屏2026-03-16 14.45.54.png`、`background-size: cover`、`background-position: center`、`min-height: 100vh` | `style.css` |
| T3-4 | 写入 `.hero-overlay` 样式：`position: absolute`、`inset: 0`、`background: rgba(0,0,0,0.45)` | `style.css` |
| T3-5 | 写入 `.hero-content` 样式：Flex 居中、`color: white`、`text-align: center`、`<h1>` 大字号 | `style.css` |
| T3-6 | 写入 `.btn-buy` 样式：白色描边按钮，含购物车 SVG 内联图标，`hover` 变白色实心 | `style.css` |

**验收：** Hero 区块全屏显示稻田背景，遮罩合适，文字白色可读，按钮可点击

---

## T4 · 产品介绍区块

**目标：** 单品展示，左图右文两列布局

| # | 操作 | 涉及文件 |
|---|------|----------|
| T4-1 | 写入 `<section id="product">` 结构：`.section-header` + `.product-card`（`.product-image-wrap` + `.product-info`） | `index.html` |
| T4-2 | 区块标题填入"优质生态大米"，副标题填入占位文字 | `index.html` |
| T4-3 | `.product-image-wrap` 内写入 `<img>`（Unsplash 米粒占位图 URL）+ `<span class="badge-organic">有机认证</span>` | `index.html` |
| T4-4 | `.product-info` 内写入产品名（占位）、描述段落（占位）、`.feature-list`（4条卖点占位，各含绿色 ✓ 符号）、`.product-price`（占位）、`.btn-group`（两个按钮） | `index.html` |
| T4-5 | 写入 `.product-card` CSS Grid 两列样式（`grid-template-columns: 1fr 1fr`）、列间距 | `style.css` |
| T4-6 | 写入 `.product-image-wrap` 样式：`position: relative`、`border-radius: var(--border-radius)`、`overflow: hidden` | `style.css` |
| T4-7 | 写入 `.badge-organic` 样式：绝对定位左上角、绿色背景、白色文字、小圆角 | `style.css` |
| T4-8 | 写入 `.feature-list` 样式：去掉默认 `list-style`，每条左侧绿色 ✓ | `style.css` |
| T4-9 | 写入 `.product-price` 样式：大号字体、`<sup>¥</sup>` + 数字 + `/单位` | `style.css` |

**验收：** 左侧图片有"有机认证"角标，右侧卖点列表对齐，价格突出，两个按钮样式区分明显

---

## T5 · 种植基地图库

**目标：** 2×2 网格展示稻田/生产地环境图

| # | 操作 | 涉及文件 |
|---|------|----------|
| T5-1 | 写入 `<section id="farm">` 结构：`.section-header` + `.farm-grid`（4个 `.farm-item`） | `index.html` |
| T5-2 | 填入区块标题"我们的种植基地"、副标题"位于原生态保护区，远离工业污染，自然环境优越" | `index.html` |
| T5-3 | 4个 `.farm-item` 分别引用图片：`images/截屏2026-03-16 14.46.05.png`、`14.46.14.png`、`14.46.27.png`、第4张填写占位 `alt` 并暂用任一图片 | `index.html` |
| T5-4 | 写入 `.farm-grid` CSS Grid 样式：`grid-template-columns: 1fr 1fr`、`gap`、最大宽度居中 | `style.css` |
| T5-5 | 写入 `.farm-item img` 样式：`width: 100%`、固定高度、`object-fit: cover`、`border-radius: var(--border-radius)` | `style.css` |

**验收：** 4张图片以 2×2 网格整齐展示，圆角一致，图片无变形

---

## T6 · 为什么选择我们

**目标：** 浅米黄背景，4列图标+文字卡片

| # | 操作 | 涉及文件 |
|---|------|----------|
| T6-1 | 写入 `<section id="features">` 结构：`.section-header` + `.features-grid`（4个 `.feature-item`） | `index.html` |
| T6-2 | 填入区块标题"为什么选择我们"、副标题占位 | `index.html` |
| T6-3 | 4个 `.feature-item` 各含：`.icon-circle`（内联 SVG 图标）、`<h4>` 标题、`<p>` 说明。内容：生态种植 / 品质保证 / 新鲜配送 / 用心服务 | `index.html` |
| T6-4 | 写入 `#features` 样式：`background: var(--color-bg-feature)` | `style.css` |
| T6-5 | 写入 `.features-grid` 样式：`grid-template-columns: repeat(4, 1fr)`、`gap`、`text-align: center` | `style.css` |
| T6-6 | 写入 `.icon-circle` 样式：`width/height: 64px`、`border-radius: 50%`、`background: var(--color-primary)`、Flex 居中，`margin: 0 auto` | `style.css` |
| T6-7 | 写入 `.icon-circle svg` 样式：`fill: white`、固定尺寸 | `style.css` |

**验收：** 4个图标列等宽排列，绿色圆形图标与文字对齐，背景色与其他区块区分

---

## T7 · 页脚

**目标：** 深色背景 3 列布局，含品牌、快捷链接、联系方式

| # | 操作 | 涉及文件 |
|---|------|----------|
| T7-1 | 写入 `<footer id="footer">` 结构：`.footer-grid`（`.footer-brand` + `.footer-links` + `.footer-contact`）+ `.footer-bottom` | `index.html` |
| T7-2 | `.footer-brand` 填入品牌名（占位）+ 品牌简介（占位）| `index.html` |
| T7-3 | `.footer-links` 填入标题"快速链接" + 4个 `<a>` 锚点链接列表 | `index.html` |
| T7-4 | `.footer-contact` 填入标题"联系我们" + 电话（占位）、邮箱（占位）、地址（占位），各行含对应 Unicode 符号（☎ ✉ ⚲） | `index.html` |
| T7-5 | `.footer-bottom` 填入版权文字（占位年份） | `index.html` |
| T7-6 | 写入 `footer` 样式：`background: var(--color-footer)`、`color: rgba(255,255,255,0.8)`、`padding` | `style.css` |
| T7-7 | 写入 `.footer-grid` 样式：`grid-template-columns: 2fr 1fr 2fr`、`gap` | `style.css` |
| T7-8 | 写入 `.footer-links a` 样式：`display: block`、行间距、`hover` 颜色变亮 | `style.css` |
| T7-9 | 写入 `.footer-bottom` 样式：`border-top: 1px solid rgba(255,255,255,0.15)`、`text-align: center`、顶部间距 | `style.css` |

**验收：** 深色背景，3列内容对齐，版权信息位于底部分隔线下方

---

## T8 · JavaScript 行为

**目标：** 为页面添加导航栏滚动效果与平滑锚点跳转

| # | 操作 | 涉及文件 |
|---|------|----------|
| T8-1 | 写入导航栏滚动监听：`window.addEventListener('scroll', ...)` 判断 `scrollY > 80`，切换 `nav.scrolled` class | `script.js` |
| T8-2 | 写入平滑滚动：`querySelectorAll('a[href^="#"]')` 拦截 `click` 事件，调用 `scrollIntoView({ behavior: 'smooth', block: 'start' })` | `script.js` |

**验收：** 向下滚动时导航栏出现阴影，点击导航链接页面平滑滚动到对应区块

---

## T9 · 整体联调与收尾

**目标：** 检查全页一致性、间距、颜色，处理边界问题

| # | 操作 |
|---|------|
| T9-1 | 检查各区块垂直间距是否均匀，调整 `--section-padding` |
| T9-2 | 检查所有图片引用路径是否正确（含中文文件名需 URL 编码或重命名） |
| T9-3 | 检查所有 `<a>` 锚点 `href` 是否与对应 `section id` 一致 |
| T9-4 | 在 Chrome DevTools 模拟 375px 移动端宽度，检查布局是否错乱（可加简单断点） |
| T9-5 | 确认浏览器 Console 无 JS 报错 |
| T9-6 | 确认页面 `<title>` 已填写，`<meta name="description">` 已添加 |

---

## T10 · 占位内容替换（待用户确认后执行）

**目标：** 将所有占位文字替换为真实品牌与产品信息

| # | 占位位置 | 替换内容来源 |
|---|----------|-------------|
| T10-1 | `<title>`、导航品牌名、页脚品牌名 | requirements.md §3 品牌名称 |
| T10-2 | Hero 主标题、副标题 | requirements.md §2 产品简介 |
| T10-3 | 产品区：产品名、描述、卖点列表、价格 | requirements.md §2 |
| T10-4 | 产品区：两个按钮的 `href` | requirements.md §2 购买按钮链接 |
| T10-5 | 产品图 `<img src="...">` | requirements.md §6 产品图（实拍或 Unsplash） |
| T10-6 | 页脚：品牌简介、创立年份、联系电话、邮箱、地址 | requirements.md §3 |
| T10-7 | 版权年份 | 当前年份 |

---

## 任务依赖关系

```mermaid
flowchart LR
    T0 --> T1 --> T2 --> T3 --> T4 --> T5 --> T6 --> T7 --> T8 --> T9
    T9 -.->|用户确认占位内容后| T10
```

> T0–T9 为代码开发阶段，T10 依赖用户填写 `requirements.md` 中的待确认事项后执行。
