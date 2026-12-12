# 愿望糖果 · Wish Candies（中文重制版）

把愿望写在纸条上，卷起来，再用纸亲手做一颗糖果：涂胶、卷起、捏紧、压褶、剪边、贴上贴纸。把一颗颗糖果装进盒子，系上蝴蝶结送给对方；对方打开盒子、撕开糖纸，就能读到你的愿望。

这是一个对 [Wish Candies](https://www.bubbbly.com/wish-candies) 的**非官方中文重制版**，使用原生 HTML/CSS/JavaScript 与 Three.js 实现，无需后端，可直接部署为静态网站。

**在线体验**：<https://mw-max999.github.io/wish-candies-cn/>

![预览](docs/preview.png)

## 功能

- **完整的 10 步手工流程**：写愿望 → 卷纸条 → 挑糖纸 → 涂胶水 → 卷成糖果 → 捏紧两端 → 压出褶边 → 剪出花边 → 贴上贴纸 → 放进盒子。每一步都有可拖拽的手势、提示与自动完成按钮。
- **真实 3D 桌面**：纸张、糖果、盒子、胶水、压褶器、剪刀均为 Three.js 实时渲染，带柔和光影与接触阴影。
- **16 种糖纸**：条纹、格子、小兔、纯色等，全部来自原版素材。
- **8 种贴纸、4 种填充碎纸、8 种缎带**，以及盒盖颜色自定义。
- **最多 12 颗糖果**，每颗糖果可以有独立的愿望、糖纸与贴纸。
- **照片与自定义糖纸**：可以把自己的照片放在盒盖上，也可以上传图片作为糖纸（图片只在浏览器本地处理，不会上传）。
- **分享链接**：设计、愿望与图片会先压缩，再生成一条完整链接；可以选择盒盖照片是否一起寄出。不带照片的链接只有两三百字符，微信里直接粘贴就能打开；带照片会更长。
- **开盒 / 合盖 / 撕糖纸**：查看模式支持点击开盒、点糖果读愿望、拖动或点击撕开糖纸。
- **声音与响应式布局**：Web Audio 合成纸张、剪刀、盒盖等音效，可随时静音；桌面与手机布局自适应。

## 本地运行

由于浏览器对 WebGL 贴图有同源限制，请通过 HTTP 打开，不要直接双击 `index.html`。

任选一种静态服务器：

```bash
# Python 3
python -m http.server 8123

# 或者 Node.js
npx serve .
```

然后访问 <http://localhost:8123/>。

## 部署

推送 `main` 后 GitHub Pages 会自动发布。每次改完前端文件，先运行：

```powershell
powershell -ExecutionPolicy Bypass -File tools/build.ps1 -Version 20261212f
```

它会把 `styles.css`、`js/app.js`、模块 import 和 `js/bundle.js` 上的 `?v=` 换成新的版本号，并重新打包 `js/bundle.js`。然后提交 `index.html`、`js/` 与 `js/bundle.js` 再推送。这样手机浏览器不会把新 HTML 和缓存里的旧脚本拼在一起。

## 技术说明

- 纯静态站点；源码用 esbuild 打包成单个 `js/bundle.js`（含 Three.js），避免手机端并发加载多个模块时被某个请求卡住。
- [Three.js](https://threejs.org/) r160（MIT License）。
- Canvas 动态生成纸条文字、贴纸、盒盖照片与缎带吊牌纹理。
- Web Audio API 实时合成音效。
- 分享状态先用 gzip 压缩、再以 Base64URL 编码在 `location.hash` 中，不依赖服务器；旧版未压缩链接仍可打开；浏览器没有原生解压接口时用内置的 fflate 解压。
- 不使用第三方短链服务（国内网络经常打不开）：分享时直接生成 GitHub Pages 的完整链接，盒盖照片可选；不带照片时链接约两三百字符，微信里可以直接粘贴打开。
- 静态资源带 `?v=` 版本号；部署前运行 `tools/build.ps1 -Version <新版本号>` 重新打包并换版本，避免手机上的旧脚本与新页面混在一起。
- 中文字体：Google Fonts 的 **Ma Shan Zheng**（SIL Open Font License 1.1），已本地打包。

## 目录结构

```
.
├── index.html            # 页面结构
├── styles.css            # 布局与视觉样式
├── js/
│   ├── app.js            # UI 状态机、步骤、分享、查看模式、上传
│   ├── scene.js          # Three.js 场景、糖果/盒子/桌面、布局与动画
│   ├── data.js           # 糖纸、贴纸、填充、缎带、步骤数据
│   ├── stickers.js       # Canvas 绘制的贴纸纹理
│   ├── audio.js          # Web Audio 音效
│   └── bundle.js         # 上面这些 + Three.js 的单文件打包（页面实际加载它）
├── assets/
│   ├── papers/           # 16 种糖纸纹理与缩略图
│   ├── table.webp        # 桌面木纹
│   ├── paper-grain.webp  # 纸张颗粒
│   ├── vendor/           # Three.js 与中文字体
│   ├── candy.svg
│   └── favicon.svg
└── docs/preview.png
```

## 来源与致谢

- 原版创意、交互与视觉：<https://www.bubbbly.com/wish-candies>
- 糖纸纹理、桌面木纹、纸张颗粒等视觉素材取自原版页面，仅用于本次学习与致敬性质的重制。
- Three.js 采用 MIT License；Ma Shan Zheng 字体采用 SIL Open Font License 1.1。

本项目与原版站点无隶属关系。原版名称、素材与相关权利归原作者所有；如需商用或再分发素材，请先获得原作者许可。
