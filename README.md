# JobsKits · 开源项目集

![Type Portfolio](https://img.shields.io/badge/type-Portfolio-475569) ![Three.js 0.180.0](https://img.shields.io/badge/Three.js-0.180.0-0369a1) ![GitHub Pages](https://img.shields.io/badge/hosting-GitHub%20Pages-126e64)

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、精选项目](#featured)
- [二、项目目录](#collections)
- [三、运行与发布](#pages)
  - [Build.mjs](#jobs-toc-heading-5)
  - [Check.mjs](#jobs-toc-heading-6)
- [四、利用 Hugo 生成静态网页教程](#hugo)
  - [4.1、核心特点](#jobs-toc-heading-8)
  - [4.2、环境配置](#jobs-toc-heading-9)
  - [4.3、安装配置](#jobs-toc-heading-10)
  - [4.4、生成站点](#jobs-toc-heading-11)
    - [4.4.1、创建一些页面资源](#jobs-toc-heading-12)
    - [4.4.2、安装皮肤](#jobs-toc-heading-13)
  - [4.5、运行Hugo](#jobs-toc-heading-14)
    - [4.5.1、本地运行](#jobs-toc-heading-15)
    - [4.5.2、发布到GitHub](#jobs-toc-heading-16)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：168（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

[JobsKits 首页](https://jobskits.github.io/)汇集我日常使用的跨端工程、独立产品、开发工具和技术笔记。下载后双击[本地首页](./官网/index.html)即可离线浏览。

## 一、<span id="featured">精选项目</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

[![在三维小岛上选择项目，或按名称搜索](./assets/JobsKits.png)](https://jobskits.github.io/)

| 想做什么 | 打开项目 |
| --- | --- |
| 在仓库菜单里同步子模块、配置和启动工程 | [JobsCommand@SourceTree](https://github.com/JobsKits/SourceTree.sh) |
| 换一台 Mac 后重用 PATH、别名和终端命令 | [JobsMacEnvVarConfigs](https://github.com/JobsKits/JobsMacEnvVarConfigs) |
| 按操作系统挑选开发工具，先预览再配置 | [🆕新系统配置](https://github.com/JobsKits/JobsConfigOS/tree/main/🆕新系统配置) |
| 在局域网传文件、模拟接口或观察系统负载 | [JobsPythonTools.py](https://github.com/JobsKits/JobsPythonTools) |
| 从 Finder 或 Windows 资源管理器的右键菜单运行工具 | [OS@Extension](https://github.com/JobsKits/JobsGenesis/tree/main/OS@Extension) |
| 查找工程笔记、交互示例和专题文章 | [JobsDocs](https://jobskits.github.io/JobsDocs/) · [区块链专题](https://jobskits.github.io/JobsDocs/blockchain/) |

## 二、<span id="collections">项目目录</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

- [JobsProds](https://jobskits.github.io/#products) 汇集 12 个独立产品和组件，语言学习下另列 3 个桌面工具。父仓使用子模块保存版本，详情页直接链接各产品仓库。
- [JobsBaseConfig](https://github.com/JobsKits/JobsBaseConfig) 的 12 个子工程和独立的 OC 本地 Pods 版可在[基础工程](https://jobskits.github.io/#base)对照。新旧工程分别进入 [byPods](https://github.com/JobsKits/JobsOCBaseConfigDemo/tree/byPods) 和 [main](https://github.com/JobsKits/JobsOCBaseConfigDemo/tree/main)。
- [JobsGenesis](https://github.com/JobsKits/JobsGenesis) 的 20 个各级子仓与两个独立功能目录分布在[精选项目](https://jobskits.github.io/#featured)和[开发工具](https://jobskits.github.io/#tools)。同一项目复用一个锚点。
- 按 `/`、`⌘ K` 或 `Ctrl K`，输入项目名、仓库名或功能词。用方向键选择、回车定位、Esc 关闭。点击标题看源码，点击官网链接看演示。离站时保留原页。

## 三、<span id="pages">运行与发布</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

[官网目录](./官网/README.md)直接存放 HTML、样式、[项目清单](./官网/Catalog.js)、交互脚本、译文与三维资源。Web 和手机浏览器共用 1 个页面、1 条路由，子页面 0 个，锚点、搜索弹窗和下拉菜单不单独计页。无业务后端或数据库。[数据库与版本](./官网/index.html#storage)说明浏览器偏好存储。[资产盘点](./.项目相关报告/首页资产盘点.md)区分本地预览、模拟设备与远端验收。

将 [Pages 发布源](https://github.com/JobsKits/JobsKits.github.io/settings/pages)保持为 GitHub Actions。推送 `main` 或在该分支上手动运行[发布工作流](https://github.com/JobsKits/JobsKits.github.io/actions/workflows/deploy.yaml)时，先构建并上传静态文件，再部署到首页。其它项目首次上线后，可手动重跑首页工作流刷新官网入口。各子站由自己的仓库发布，撤下首页不会删除子站。

### <span id="jobs-toc-heading-5" data-jobs-toc="v2">[Build.mjs](./.github/Pages/Build.mjs)</span><!-- jobs-toc:heading-end -->

> **目的：** 从本次 Git 索引导出公开文件。

- 用 Node.js 24 对照 [.gitattributes](./.gitattributes) 的 `jobs-pages` 清单读取普通文件，检查脚本、链接、十种语言、分组数量和 OC 分支。
- 工作流使用 `--probe` 核对官网可达性。无法确认的站点暂不展示跳转链接，仍保留项目源码。导出时剔除本地相对路径。
- 仅向新目录写入静态产物，缺文件或校验失败会阻止上传。[发布定义](./.github/workflows/deploy.yaml)不读取旧的 `public/`。

### <span id="jobs-toc-heading-6" data-jobs-toc="v2">[Check.mjs](./.github/Pages/Check.mjs)</span><!-- jobs-toc:heading-end -->

> **目的：** 在断网的 Chrome 测试会话中验证可操作的首页。

- 用外部 Playwright 驱动本地页面，检查场景、触控、键盘、搜索、主题、语言、锚点及图形回退。运行方式见[站点验收](./官网/README.md#check)。
- [Markdown 目录工具](./.jobs-markdown-toc/README.md)提供文档过滤与复检。`assets/` 保存本文截图，`archetypes/`、`content/`、`themes/`、`hugo.toml` 与 `public/` 对应下方保留的 Hugo 示例。

## 四、<span id="hugo">利用 [Hugo](https://gohugo.io/) 生成静态网页教程</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

> 以下为原有 Hugo 教程和示例工作流。维护当前首页请参考[运行与发布](#pages)，不要用示例覆盖正在使用的发布文件。

![Generator Hugo](https://img.shields.io/badge/generator-Hugo-0369a1) ![Type Blog](https://img.shields.io/badge/type-Blog-475569)

[Hugo中文文档](https://www.gohugo.org/)

### <span id="jobs-toc-heading-8" data-jobs-toc="v2">4.1、核心特点</span><!-- jobs-toc:heading-end -->

> **没有后端、没有数据库、速度极快**

```mermaid
flowchart LR
    A[编写内容<br/>Markdown] --> B[Hugo 读取内容]
    B --> C[套用主题<br/>Theme / 模板]
    C --> D[生成静态站点<br/>HTML CSS JS]
    D --> E[发布部署<br/>GitHub Pages / CDN / 服务器]
    E --> F[用户访问网站]
```

### <span id="jobs-toc-heading-9" data-jobs-toc="v2">4.2、环境配置 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

* 推荐终端：[**Oh-My-Zsh**](https://ohmyz.sh/)

  ```shell
  sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"
  ```

* [**Homebrew**](https://brew.sh/)

  ```shell
  $SYSTEM_BIN_DIR/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
  ```

### <span id="jobs-toc-heading-10" data-jobs-toc="v2">4.3、安装配置 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

* 推荐利用[**Homebrew**](https://brew.sh/)自动安装配置[**Hugo**](https://gohugo.io/)

  ```
  brew install hugo
  ```

* 验证

  ```
  hugo version
  ```

### <span id="jobs-toc-heading-11" data-jobs-toc="v2">4.4、生成站点 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

* `hugo new site JobsBlog`

  ```shell
  Last login: Wed Apr  8 10:28:06 on ttys000
  ➜  Desktop hugo new site JobsBlog
  Congratulations! Your new Hugo project was created in ~/Desktop/JobsBlog.
  
  Just a few more steps...
  
  1. Change the current directory to ~/Desktop/JobsBlog.
  2. Create or install a theme:
     - Create a new theme with the command "hugo new theme <THEMENAME>"
     - Or, install a theme from https://themes.gohugo.io/
  3. Edit hugo.toml, setting the "theme" property to the theme name.
  4. Create new content with the command "hugo new content <SECTIONNAME>/<FILENAME>.<FORMAT>".
  5. Start the embedded web server with the command "hugo server --buildDrafts".
  
  See documentation at https://gohugo.io/.
  ```

* 目录结构

  ```
  JobsBlog/
  ├── content/     # 文章
  ├── themes/      # 主题
  ├── static/      # 静态资源
  ├── config.toml  # 配置
  ```
  
  ![image-20260408104336417](./assets/image-20260408104336417.png)

#### <span id="jobs-toc-heading-12" data-jobs-toc="v2">4.4.1、创建一些页面资源 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

* 创建文章页面

  ```shell
  hugo new about.md
  ```

* 创建第一篇文章，放到 `post` 目录，方便之后生成聚合页面

  ```shell
  hugo new post/first.md
  ```

#### <span id="jobs-toc-heading-13" data-jobs-toc="v2">4.4.2、安装皮肤 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

* 进入`themes`文件夹

  ```shell
  git clone https://github.com/spf13/hyde.git
  ```

### <span id="jobs-toc-heading-14" data-jobs-toc="v2">4.5、运行`Hugo` <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

#### <span id="jobs-toc-heading-15" data-jobs-toc="v2">4.5.1、本地运行 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

![image-20260408105123927](./assets/image-20260408105123927.png)

* 跳出`themes`文件目录，并且回到`Test_Hugo`目录，执行命令：

  ```shell
  hugo server --theme=hyde --buildDrafts
  ```

  ```shell
  Last login: Wed Apr  8 10:48:22 on ttys000
  ➜  Desktop ~/Desktop/JobsBlog 
  ➜  JobsBlog hugo server --theme=hyde --buildDrafts
  Watching for changes in ~/Desktop/JobsBlog/archetypes, ~/Desktop/JobsBlog/assets, ~/Desktop/JobsBlog/content/post, ~/Desktop/JobsBlog/data, ~/Desktop/JobsBlog/i18n, ~/Desktop/JobsBlog/layouts, ~/Desktop/JobsBlog/static, ~/Desktop/JobsBlog/themes/hyde/archetypes, ~/Desktop/JobsBlog/themes/hyde/assets/css, ~/Desktop/JobsBlog/themes/hyde/layouts/{_default,partials}, ... and 1 more
  Watching for config changes in ~/Desktop/JobsBlog/hugo.toml
  Start building sites … 
  hugo v0.160.0+extended+withdeploy darwin/arm64 BuildDate=2026-04-04T13:32:34Z VendorInfo=Homebrew
  
  
                    │ EN 
  ──────────────────┼────
   Pages            │ 12 
   Paginator pages  │  0 
   Non-page files   │  0 
   Static files     │  2 
   Processed images │  0 
   Aliases          │  0 
   Cleaned          │  0 
  
  Built in 2 ms
  Environment: "development"
  Serving pages from disk
  Running in Fast Render Mode. For full rebuilds on change: hugo server --disableFastRender
  Web Server is available at http://localhost:1313/ (bind address 127.0.0.1) 
  Press Ctrl+C to stop
  ```

* 此时，页面服务（监听默认端口1313）已经开启，可以在浏览器里面进行访问

  > **注意：只要关闭Mac终端或者Ctrl+C，都会结束掉页面服务，导致 http://localhost:1313 无法打开**

  ```url
  http://localhost:1313
  ```

#### <span id="jobs-toc-heading-16" data-jobs-toc="v2">4.5.2、发布到[**GitHub**](https://github.com/) <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

* 首先在[**GitHub**](https://github.com/)上创建一个代码仓库，命名为：**`Jobs.github.io`** 

* 回到此项目的根目录，运行 ➤  `hugo --theme=hyde --baseURL="http://coderzh.github.io/"`

  ```shell
  ➜  JobsBlog git:(main) ✗ hugo --theme=hyde --baseURL="http://coderzh.github.io/"
  Start building sites … 
  hugo v0.160.0+extended+withdeploy darwin/arm64 BuildDate=2026-04-04T13:32:34Z VendorInfo=Homebrew
  
  
                    │ EN 
  ──────────────────┼────
   Pages            │ 10 
   Paginator pages  │  0 
   Non-page files   │  0 
   Static files     │  2 
   Processed images │  0 
   Aliases          │  0 
   Cleaned          │  0 
  
  Total in 10 ms
  ➜  JobsBlog git:(main) ✗ 
  ```

* 在该项目文件夹下面 ➤ **Setting** （上方标签） ➤ **Code and automation**（左侧边栏） ➤ **Pages**（原**GitHub Pages**）

* 创建并启动工作流 。上传到[**GitHub**](https://github.com/)后会被自动识别

  > 在项目根目录下新建`.github/workflows/deploy.yaml`

  ```yaml
  name: Deploy Hugo site to Pages
  
  on:
    push:
      branches:
        - main
    workflow_dispatch:
  
  permissions:
    contents: read
    pages: write
    id-token: write
  
  concurrency:
    group: pages
    cancel-in-progress: true
  
  jobs:
    build:
      runs-on: ubuntu-latest
  
      env:
        HUGO_VERSION: 0.145.0
  
      steps:
        - name: Checkout
          uses: actions/checkout@v4
          with:
            fetch-depth: 0
  
        - name: Setup Pages
          id: pages
          uses: actions/configure-pages@v5
  
        - name: Setup Hugo
          uses: peaceiris/actions-hugo@v3
          with:
            hugo-version: ${{ env.HUGO_VERSION }}
            extended: true
  
        - name: Build with Hugo
          run: hugo --minify --baseURL "${{ steps.pages.outputs.base_url }}/"
  
        - name: Upload artifact
          uses: actions/upload-pages-artifact@v3
          with:
            path: ./public
  
    deploy:
      needs: build
      runs-on: ubuntu-latest
  
      environment:
        name: github-pages
        url: ${{ steps.deployment.outputs.page_url }}
  
      steps:
        - name: Deploy to GitHub Pages
          id: deployment
          uses: actions/deploy-pages@v4
  ```

**可能需要等待几分钟，这个时候访问浏览器：https://jobskits.github.io/ 🍺成功🍺**

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
