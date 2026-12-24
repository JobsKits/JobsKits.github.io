# JobsKits 首页维护

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、在岛上选择项目](#island)
- [二、更新项目与场景](#editing)
- [三、验收与导出](#check)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：21（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

[首页](./index.html)是唯一入口，双击即可运行。打开[项目总览](../README.md)查看分组、发布设置与历史教程。

## 一、<span id="island">在岛上选择项目</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

点击显示器查看基础工程，键盘打开开发工具，咖啡杯打开产品与组件，书本定位 JobsDocs。拖动或用左右方向键旋转，Home 复位，Enter 查看基础工程。触屏横向滑动旋转，竖向滑动保留页面滚动。没有 WebGL 2 时使用同一场景的[静态图](./Island.png)，仍可从导航和搜索访问全部项目。

滚动时顶栏始终可见，当前组名贴在顶栏下方，随本组结束移出。搜索和项目链接会把目标卡片定位在组名下方。右下角箭头立即跳到页首或页尾。页中显示两个方向，页首只显示向下键，页尾只显示向上键，整页可见时隐藏两键。

本机的「本地官网」从本文件夹向上两级解析，依赖同层检出的 JobsProds、JobsBaseConfig 与 JobsGenesis 及其子模块。单独下载本站可用搜索、目录和源码链接。JobsDocs、区块链专题和设备采集站需要联网。主题默认跟随系统，也可固定为白天或黑夜。浏览器保存主题和语言，无法识别的旧主题按跟随系统处理。搜索词、旋转角度和展开状态不写入持久存储。

## 二、<span id="editing">更新项目与场景</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

- [Catalog.js](./Catalog.js) 是项目数据源。保留稳定的 `id`，用 `repo` 表示公开仓库或目录，`site` 表示官网目标，`local` 表示跨仓本地入口，缺省设为 `null`。增加条目时同步[导出校验](../.github/Pages/Build.mjs)和[浏览器测试](../.github/Pages/Check.mjs)中的预期数量。新增静态文件还要登记[公开属性](../.gitattributes)与导出文件表。
- [Home.js](./Home.js)负责目录、搜索、偏好和像素图案。[Languages.js](./Languages.js)存放十种语言的控件文案。[Style.css](./Style.css)负责桌面、窄屏、明暗与减少动态效果。[Scene.js](./Scene.js)用几何体与画布纹理搭建场景。直接调整场景无需重新打包依赖。
- [Logo](./Logo.svg)、小岛、夜景和项目图标为本站自绘。[GitHub 标志](./Vendor/GitHub.svg)来自 [theSVG](https://thesvg.org/brand/github)，仅用于标识 GitHub 入口。使用系统字体。
- [**Three.js**](https://threejs.org/) 0.180.0 的原始模块与圆角几何体复用 JobsBaseConfig 同版资源，保留 [MIT 许可](./Vendor/LICENSE)。只有更新依赖或更改[导出项](./Vendor/entry.js)时才需在仓库根重新打包。

```shell
npm exec --yes --package=esbuild@0.28.2 -- esbuild 官网/Vendor/entry.js --bundle --alias:three=./官网/Vendor/three.module.min.js --global-name=Island3D --target=es2020 --supported:template-literal=false --minify --legal-comments=inline --outfile=官网/Vendor/three.js
```

## 三、<span id="check">验收与导出</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

在仓库根执行。使用 Node.js 24、Git 与本机 Chrome。测试工具安装在临时目录内。完整跨仓验收还需要上文的 15 个本地首页。

```shell
work="$(mktemp -d)"
npm install --prefix "$work" --no-audit --no-fund playwright-core@1.66.1
node .github/Pages/Check.mjs "$work/node_modules/playwright-core"
node .github/Pages/Build.mjs "$work/site" --probe
```

导出只读取 Git 索引。请先核对待发布文件，再运行最后一行。只有提供 `--probe` 时才联网检查各站点，成功响应 HTML 的官网显示访问入口，超时或未发布的项目保留源码入口。发布包不携带本机路径、说明、旧博客或测试工具。工作流分离构建与部署，详见 [GitHub Pages 自定义工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。

需要撤下首页时，在本仓 Pages 设置取消发布，并停止本仓的自动发布工作流以免下次推送又上线。子站继续由各自仓库管理。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
