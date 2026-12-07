# 江苏代维管理看板

纯静态站点，无构建步骤、无后端依赖。入口 `index.html` 会自动跳转到 `看板.html`，并保留 URL 上的 hash。

## 本地打开

直接双击 `index.html` 即可（会跳转到 `看板.html`）。也可以双击 `看板.html` 直接进入。

如需用本地服务器预览，在本目录执行：

```bash
python -m http.server 8000
```

然后访问 `http://127.0.0.1:8000/`。

## 目录结构

```text
.
├── index.html          # 入口，自动跳转到 看板.html 并保留 hash
├── 看板.html            # 看板页面与模板
├── assets/
│   ├── app.css         # 样式
│   ├── app.js          # 路由、渲染与交互
│   ├── data.js         # 看板数据
│   ├── map-js.js       # 江苏地图数据与绘制
│   └── logo.png        # 历史资源，当前页面未引用
├── screenshots/        # 本地截图，不参与部署
├── 使用说明.txt
├── README.md
└── .gitignore
```

## 部署到腾讯 EdgeOne Pages

先上传到 GitHub：

1. 在 GitHub 新建仓库。
2. 在项目目录执行 `git init`、`git add .`、`git commit -m "init"`，再推送到该仓库。

再在腾讯 EdgeOne Pages 中托管：

1. 选择从 GitHub 导入仓库，授权并选中上一步的仓库。
2. 构建命令留空。
3. 输出目录选择看板目录根（仓库根目录，即包含 `index.html` 的目录）。
4. 自定义域名可留空，直接使用平台分配的域名。
5. 保存并发布，访问分配的域名即可，入口为 `index.html`。

页面与资源均为相对路径，hash 路由不需要服务端重写。
