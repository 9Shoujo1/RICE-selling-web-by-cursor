# 生态大米网站设计文档

## 1. 核心目标

| 目标 | 说明 |
|------|------|
| 品牌展示 | 通过视觉设计传递"生态、天然、高品质"的品牌调性 |
| 单品聚焦 | 全页服务于一款大米，信息层次清晰，避免干扰 |
| 促进转化 | 关键位置（Hero、产品区）放置购买入口，降低用户行动成本 |
| 建立信任 | 用种植基地实景图和卖点说明增强产品可信度 |
| 零依赖部署 | 纯静态文件，无需服务器，可直接托管于任意静态平台 |

---

## 2. 设计架构图

```mermaid
flowchart TD
    subgraph entry [入口层]
        browser[用户浏览器]
    end

    subgraph files [文件层]
        html[index.html]
        css[style.css]
        js[script.js]
        img[images/]
    end

    subgraph sections [页面区块层]
        nav[导航栏 Nav]
        hero[Hero 全屏大图]
        product[产品介绍 Product]
        farm[种植基地图库 Farm]
        features[为什么选择我们 Features]
        footer[页脚 Footer]
    end

    browser --> html
    html --> css
    html --> js
    html --> img
    html --> nav --> hero --> product --> farm --> features --> footer
```

### 数据流向

```mermaid
flowchart LR
    requirements[requirements.md\n占位内容] -->|填写真实内容| html
    img[images/ 本地图片] -->|直接引用路径| hero
    img -->|直接引用路径| farm
    unsplash[Unsplash URL\n产品图占位] -->|替换为实拍图| product
    html[index.html] -->|link rel stylesheet| css[style.css]
    html -->|script src| js[script.js]
```

---

## 3. 模块划分

### 3.1 文件模块

```
Rice_web/
├── index.html        # 页面主体结构，包含所有区块 HTML
├── style.css         # 全局样式、CSS 变量、各区块样式
├── script.js         # 平滑滚动、导航栏固定效果
├── images/           # 本地图片资源
│   ├── 截屏2026-03-16 14.45.54.png   → Hero 背景
│   ├── 截屏2026-03-16 14.46.05.png   → 种植基地图 1
│   ├── 截屏2026-03-16 14.46.14.png   → 种植基地图 2
│   └── 截屏2026-03-16 14.46.27.png   → 种植基地图 3
├── requirements.md   # 需求文档
└── design.md         # 本设计文档
```

### 3.2 页面区块模块

| 模块 | ID | 背景色 | 核心布局 |
|------|----|--------|----------|
| 导航栏 | `#nav` | `#ffffff` + 阴影 | Flex，两端对齐 |
| Hero | `#hero` | 背景图 + 遮罩 | Flex 居中，单列 |
| 产品介绍 | `#product` | `#ffffff` | Grid 两列（图 / 文） |
| 种植基地 | `#farm` | `#ffffff` | Grid 2×2 |
| 为什么选择我们 | `#features` | `#f9f6ee` | Grid 四列 |
| 页脚 | `#footer` | `#1e2330` | Grid 三列 |

---

## 4. 组件结构

### 4.1 导航栏 `<nav>`

```
<nav>
├── .nav-brand          # 左侧：SVG 图标 + 品牌名文字
└── .nav-links          # 右侧：4个 <a> 锚点链接
```

- 行为：页面滚动超过 80px 时，JS 为 `<nav>` 添加 `.scrolled` 类，触发阴影加深效果

### 4.2 Hero 区块 `<section#hero>`

```
<section#hero>          # background-image: 本地稻田图
└── .hero-overlay       # position:absolute 半透明黑色遮罩
    └── .hero-content   # 居中内容容器
        ├── <h1>        # 主标题（占位）
        ├── <p>         # 副标题（占位）
        └── <a.btn-buy> # 购买按钮，含购物车 SVG 图标
```

### 4.3 产品介绍 `<section#product>`

```
<section#product>
├── .section-header     # 标题 + 副标题，居中
└── .product-card       # Grid 两列容器
    ├── .product-image-wrap
    │   ├── <img>           # 产品图（占位 Unsplash URL）
    │   └── .badge-organic  # "有机认证"角标，绝对定位
    └── .product-info
        ├── <h3>            # 产品名（占位）
        ├── <p>             # 产品描述（占位）
        ├── .feature-list   # 卖点列表，每项含绿色 ✓ 图标
        │   └── <li> × N    # 各卖点（占位）
        ├── .product-price  # 价格（占位）
        └── .btn-group
            ├── <a.btn-primary>   # 立即购买（深色实心）
            └── <a.btn-outline>   # 了解更多（描边）
```

### 4.4 种植基地 `<section#farm>`

```
<section#farm>
├── .section-header     # 标题 + 副标题，居中
└── .farm-grid          # CSS Grid 2×2
    └── .farm-item × 4  # 每项：<img> + 圆角、object-fit:cover
```

- 图片来源：images/ 文件夹中 3 张现有环境图（第 4 张占位）

### 4.5 为什么选择我们 `<section#features>`

```
<section#features>      # background: #f9f6ee
├── .section-header     # 标题 + 副标题，居中
└── .features-grid      # CSS Grid 四列
    └── .feature-item × 4
        ├── .icon-circle    # 绿色圆形容器，内含 SVG 图标
        ├── <h4>            # 特性标题
        └── <p>             # 特性说明
```

4 个条目：生态种植 / 品质保证 / 新鲜配送 / 用心服务

### 4.6 页脚 `<footer#footer>`

```
<footer#footer>         # background: #1e2330
├── .footer-grid        # CSS Grid 三列
│   ├── .footer-brand   # 品牌名 + 简介（占位）
│   ├── .footer-links   # 快速链接列表（4个锚点）
│   └── .footer-contact # 联系方式（电话、邮箱、地址，均占位）
└── .footer-bottom      # 版权信息，居中，border-top 分隔
```

---

## 5. CSS 变量与样式规范

在 `style.css` 顶部通过 `:root` 统一声明，方便后续占位替换为真实品牌色：

```css
:root {
  --color-primary:    #22c55e;
  --color-primary-hover: #16a34a;
  --color-bg:         #ffffff;
  --color-bg-feature: #f9f6ee;
  --color-footer:     #1e2330;
  --color-text:       #1a1a1a;
  --color-muted:      #666666;
  --font-stack: -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
  --border-radius: 12px;
  --section-padding: 80px 0;
}
```

---

## 6. JavaScript 行为

`script.js` 仅包含两个轻量行为，不引入任何框架：

| 功能 | 实现方式 |
|------|----------|
| 导航栏滚动效果 | `window.addEventListener('scroll', ...)` 监听滚动位置，切换 `.scrolled` class |
| 锚点平滑滚动 | `document.querySelectorAll('a[href^="#"]')` 拦截点击，调用 `scrollIntoView({ behavior: 'smooth' })` |

---

## 7. 依赖清单

### 外部依赖

| 类型 | 名称 | 用途 | 引入方式 |
|------|------|------|----------|
| 图片 CDN | [Unsplash](https://unsplash.com) | 产品图占位（米粒特写） | `<img src="https://images.unsplash.com/...">` |

> 待用户提供产品实拍图后，将 Unsplash URL 替换为本地路径，届时**完全零外部依赖**。

### 无需引入

| 排除项 | 原因 |
|--------|------|
| CSS 框架（Tailwind / Bootstrap） | 页面简单，手写 CSS 更轻量可控 |
| 图标库（FontAwesome / Iconfont） | 全部使用内联 SVG，无网络请求 |
| JS 框架（Vue / React） | 静态展示页，无状态管理需求 |
| 字体 CDN（Google Fonts） | 使用系统中文字体栈，避免加载延迟 |

### 运行环境

| 项目 | 要求 |
|------|------|
| 运行方式 | 直接用浏览器打开 `index.html`，或托管至任意静态服务器 |
| 浏览器兼容 | Chrome / Safari / Firefox 近两年版本 |
| 构建工具 | 无需，无编译步骤 |
