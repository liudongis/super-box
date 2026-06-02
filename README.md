# 超级工具箱 (Super Toolbox) - 极简 & 高颜值 & SEO 友好型代码架构

这是一个面向高频开发者与办公工具的**物理隔离、多页面静态应用 (MPA)**。整个项目舍弃了复杂的打包构建，每个工具都是一个独立的文件夹目录，不交叉引用，极大方便搜索引擎 (SEO) 进行单页面深度爬取和推广，同时后端服务完全解耦。

---

## 📂 项目目录结构

```
super-box/
├── frontend/                     # 前端静态网站目录
│   ├── index.html                # 主页大厅 (毛玻璃暗黑风格，支持即时搜索与过滤)
│   ├── css/                      # 全局公共样式 (主页布局与基础变量)
│   ├── js/                       # 全局公共 JS (包含主页搜索筛选逻辑)
│   ├── sitemap.xml               # 站点地图 (SEO 爬虫抓取核心)
│   └── tools/                    # 工具箱目录 (每个工具是一个独立文件夹)
│       └── demo-tool/            # 【演示工具模板】
│           ├── index.html        # 独立落地页 (含独立的 Title/Meta 标签)
│           ├── style.css         # 工具专有样式
│           └── script.js         # 工具专有业务逻辑 (含本地统计和后端联调 API)
│
├── backend/                      # 独立后端服务目录 (基于 Java Spring Boot + Maven)
│   ├── pom.xml                   # Maven 构建依赖配置
│   └── src/main/                 # Java 源码与配置
│       ├── java/com/superbox/api/ # Spring Boot 启动类、CORS跨域配置、控制器
│       └── resources/            # application.yml 服务配置文件 (默认端口 8000)
│
└── README.md                     # 本说明指南
```

---

## ⚡ 快速启动指南

### 1. 前端启动 (`frontend`)
由于采用极简的 HTML+JS 静态多页面设计，您有以下两种方式启动：
* **方式一（最简单）**：直接在您的 IDE (如 IntelliJ IDEA / VS Code) 中右键 `frontend/index.html` -> 选择在浏览器中打开，或者双击直接运行。
* **方式二（推荐，利于测试）**：在 `frontend` 目录下启动本地 HTTP 服务，例如：
  ```bash
  # 使用 Python 快速启动静态服务
  cd frontend
  python -m http.server 3000
  ```
  然后在浏览器中访问 `http://localhost:3000`。

### 2. 后端启动 (`backend`)
后端使用 Java (Spring Boot) 技术栈，提供健壮且规范的开发支持：
1. 确保安装了 Java 8 (或以上版本，如 JDK 11 / JDK 17) 以及 Maven。
2. 打开终端，进入 `backend` 目录，编译并启动：
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   或者在 IntelliJ IDEA 中直接加载 `backend/pom.xml`，右键运行 `SuperBoxApplication.java`。
3. 后端服务默认会运行在 `http://localhost:8000`。您可以通过浏览器直接访问该链接来确认状态。前端页面请求联调 API `/api/hello` 时，后端会自动处理 CORS 并吐出标准化 JSON 格式。

---

## 🛠️ 如何快速新建一个子工具？

得益于完美的**文件夹物理隔离设计**，创建一个新工具只需 **3 步**，无需配置任何打包工具，且绝不影响父包：

### 第一步：创建工具文件夹
在 `frontend/tools/` 目录下创建一个新文件夹，例如 `json-format`：
```
frontend/tools/json-format/
├── index.html
├── style.css
└── script.js
```
*(您可以直接复制 `frontend/tools/demo-tool/` 内的所有文件作为模板)*

### 第二步：编写工具逻辑与 SEO 标签
在新建的 `index.html` 中定制该工具专属的 SEO 标题、描述和关键词：
```html
<title>JSON 格式化工具 - 在线美化与语法校验 - 超级工具箱</title>
<meta name="description" content="提供一键在线JSON格式化、美化及语法错误校验，快速折叠层级结构...">
```

### 第三步：在主页添加卡片链接
打开主项目前端主页 `frontend/index.html`，在 `tools-grid` 容器中加入该工具的跳转卡片（卡片已内置响应式毛玻璃样式）：
```html
<a href="tools/json-format/index.html" class="tool-card" data-category="dev">
    <div class="tool-icon-wrapper">{"}"}</div>
    <h3>JSON 格式化与解析</h3>
    <p>快速对 JSON 数据进行美化、压缩、转义及层级化可视化展示，自动校验语法错误。</p>
    <span class="tool-tag">开发转换</span>
</a>
```

---

## 📈 推广与 SEO 配置清单

1. **自定义 Meta TDK**：每开发一个新工具，请务必修改其 `index.html` 的 `<title>` 和 `<meta name="description">`。这是搜索引擎判断网页相关性的首要依据。
2. **更新 Sitemap**：新工具发布后，在 `frontend/sitemap.xml` 中追加工具的 URL 路径，便于爬虫以最快速度发现并收录。
3. **部署托管**：
   * 前端可以直接一键部署在 Github Pages、Vercel、Netlify 或各类静态 CDN 上（成本极低，且自带 HTTPS / CDN 加速，对 SEO 分数有极大帮助）。
   * 后端服务独立部署于您的服务器上，前端 `script.js` 中的 fetch 地址修改为您的生产环境 API 地址即可。
