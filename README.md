# 响水大米 / 生态大米

静态单页网站，用于展示与推广一款生态大米产品。

## 技术栈

- HTML5 + CSS3 + 原生 JavaScript
- 无构建工具，无外部依赖

## 本地运行

用浏览器直接打开根目录下的 `index.html`，或使用任意静态服务器：

```bash
# 示例：Python 3
python3 -m http.server 8080
# 访问 http://localhost:8080
```

## 目录结构

```
Rice_web/
├── index.html      # 页面入口
├── style.css       # 样式
├── script.js       # 导航与锚点交互
├── images/         # 图片资源（Hero、产品图、种植基地等）
├── docs/           # 项目文档
│   ├── requirements.md
│   ├── design.md
│   └── task.md
├── README.md
└── .gitignore
```

## 文档

- [需求文档](docs/requirements.md)
- [设计文档](docs/design.md)
- [任务分解](docs/task.md)
