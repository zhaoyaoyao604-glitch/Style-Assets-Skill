# 规范资产中心

这是可直接编辑和部署的静态前端。克隆仓库后，用浏览器打开 `dist/index.html`。

- `dist/index.html` 包含首页、规范目录、项目详情和下载入口。
- `dist/component-showcase/component-showcase.html` 是组件总览内容源文件。配套的 CSS、JavaScript 和素材都在同一目录下。
- `dist/oula-vibe-coding.zip` 是站内共用的 Skill 下载包。
- 修改组件总览后，在本目录运行 `python build_component_overview.py`，重新生成站内共用的 `dist/euler-component-overview.html`。脚本使用 Python 3.10 或更新版本的标准库。

部署时可直接将整个 `dist` 作为静态站点目录。
