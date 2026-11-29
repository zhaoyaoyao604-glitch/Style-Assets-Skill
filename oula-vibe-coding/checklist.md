# 交付前自检表

> 收工前必须逐条检查，结果以 ✓/✗ + 验证证据贴在最终回复。任何一条 ✗ 不允许提交。

## 一、10 条红线（必须全部 ✓）

### 红线 1 / vendor 资源齐全
- [ ] `ls vendor/` 包含：`antd.min.js` `antd.min.css` `theme-override.css` `theme-variables.css` `theme-variables-ext.css` `theme-global.css` `theme-page-styles.css` `oula-patterns.css` `icons.min.js` `react.production.min.js` `react-dom.production.min.js` `babel-standalone.min.js` `dayjs.min.js`
- [ ] 如图表页面还需：`echarts.min.js` `oula-echarts-theme.js`
- [ ] DevTools Network 无 vendor 404

### 红线 2 / CSS 修复全注入
- [ ] HTML 引入了 `theme-override.css`（`<link rel="stylesheet" href="./vendor/theme-override.css">`）
- [ ] HTML 内联 `<style>` 块包含所有关键修复
- [ ] JS 中存在 `setTimeout(() => { … }, 300)` 延迟注入兜底

### 红线 3 / KPI 卡用 stat-card
- [ ] grep `stat-card__icon--` 命中 ≥ 4 处（金/蓝/绿/橙四色）
- [ ] 无裸 `<Statistic>`（KPI 场景必须 stat-card 包裹）
- [ ] 每个 stat-card 有 Antd Icon + 颜色 token

### 红线 4 / 涨跌色仅看正负
- [ ] grep `var\(--color-rise\)` 列出所有命中行，逐行核对数值 ≥ 0
- [ ] grep `var\(--color-fall\)` 列出所有命中行，逐行核对数值 < 0
- [ ] grep `DrawdownText|VolatilityText|RiskText` 预期 0 命中
- [ ] grep `#f54940` / `#00b99a` 字面量，预期 0 命中

### 红线 5 / 主色仅金色 token
- [ ] grep `linear-gradient` / `background:` 无 `purple|indigo|cyan|violet`
- [ ] 渐变面板用 `var(--gradient-primary-*)`

### 红线 6 / hover 微交互
- [ ] grep `translateY(-2px)` 仅命中 `.clickable-card` 卡片
- [ ] 纯展示卡片无 `:hover { transform }` 规则
- [ ] 金色主按钮悬停切换金色渐变，无描边、无阴影、无位移

### 红线 7 / 数字滚动
- [ ] grep `useCountUp` 命中所有 KPI 数值
- [ ] 页面加载后能看到数字从 0 滚动到目标值

### 红线 8 / 卡片入场动画
- [ ] grep `oula-card-enter` 命中所有首屏 Card
- [ ] grep `animationDelay` 有阶梯延迟
- [ ] 刷新能看到卡片自上而下渐入

### 红线 9 / 图标用 Antd Icon
- [ ] grep `const \{[^}]*Outlined` 确认从 icons 解构
- [ ] 全文无 emoji 字符
- [ ] 无 unicode 符号代替图标（涨跌箭头除外）

### 红线 10 / 布局完整性
- [ ] 根容器 `minHeight:'100vh'` + `background:var(--color-bg-layout)`
- [ ] 浏览器缩到 1280×800，无下半截空白
- [ ] 同列 Card 用 Space 包裹统一宽度
- [ ] 筛选栏与主 Card 同宽

---

## 二、UX 补充检查（非红线但建议覆盖）

**信息层级**
- [ ] 只有 1 个 primary 按钮
- [ ] 页面标题 H2 明确

**三态设计**
- [ ] 表格/列表/异步区块有 loading 态
- [ ] 空态有友好 Empty + CTA
- [ ] 错误态有重试入口

**操作反馈**
- [ ] 异步按钮有 loading
- [ ] 提交成功/失败有 message 反馈
- [ ] 危险操作有 Popconfirm

**数据呈现**
- [ ] 金额千分位
- [ ] 空值统一 `-`
- [ ] 时间相对显示 + Tooltip 绝对
- [ ] 长文本 ellipsis + Tooltip
- [ ] 状态用 Tag
- [ ] 手机号/身份证脱敏

**可发现性**
- [ ] 主操作靠右
- [ ] 行操作 ≤ 3 个
- [ ] 危险操作 Dropdown 末尾 + danger

**响应式**
- [ ] 表格 `scroll={{x:1200}}`
- [ ] 主键列 fixed:left、操作列 fixed:right
- [ ] Row/Col 用响应式断点

**表单**
- [ ] dirty 提示 Modal.confirm
- [ ] 独立页面无面包屑无返回

**空间节奏**
- [ ] 页面 24px、卡片间距 12px
- [ ] 无 3/5/7px 非规范间距
- [ ] Space 未用 `display:'block'`
- [ ] 内嵌表格 Card body padding ≥ 8px

**卡片交互**
- [ ] stat-card/表格 Card 未加 `.clickable-card`
- [ ] 仅 onClick 卡片有 hover 上浮

---

## 三、转换模式专项

- [ ] 原 CDN 引用已全部替换为 vendor 资源
- [ ] 组件 API 已按 v6 调整（open/visible、items/TabPane）
- [ ] 裸 Statistic → stat-card
- [ ] Empty → vendor/empty-svg/ SVG
- [ ] button-tabs / range-tabs 已替换
- [ ] useCountUp 已包裹 KPI 数字
- [ ] oula-card-enter 已添加首屏 Card

---

## 四、字体 + 文本色板

- [ ] 字体栈 `"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif`
- [ ] 无非规范字号（11/13/15/17px）
- [ ] 筛选栏标签 12px + fontWeight:500
- [ ] 标题 `var(--color-text-strong)`、正文 `var(--color-text)`、辅助 `var(--color-text-muted)`
- [ ] 主按钮文字 `var(--color-primary-8)`（非白色）
- [ ] 无 `#1890ff`/`#333`/`#666`/`#999` 作为文本色
- [ ] 所有内联 `color:#xxx` 已替换为 token
- [ ] 涨跌色仅看正负（grep 验证）

---

## 五、组件样式覆盖合规（抽查 DevTools）

- [ ] 主按钮金色渐变背景 + 深金文字
- [ ] 金色主按钮悬停切换金色渐变，无描边、无阴影、无位移
- [ ] Checkbox 选中渐变金 + 深棕勾号 `#8A4E00`
- [ ] Radio 选中渐变金 + 白色内圆
- [ ] Switch 开=渐变金、关=Black-25%
- [ ] DatePicker 选中日期圆形金色背景，无蓝色残留
- [ ] Select 焦点金色边框，无蓝色残留
- [ ] Table 选中行 `var(--color-primary-1)`，固定列一致
- [ ] Tabs InkBar 3px 金色 + `border-radius:3px 3px 0 0`
- [ ] Pagination 当前页渐变金 + 深金文字

---

## 六、ECharts 专项（有图表时）

- [ ] `echarts.init(dom, 'oula')` 已注册主题
- [ ] option 中无 `color:'#xxx'` 硬编码
- [ ] 涨跌图表用 `getComputedStyle` 取 `--color-rise`/`--color-fall`
- [ ] 无 CSS 变量字符串直接传入 option
- [ ] 多系列按序用 `--color-chart-linear-*` 色板
- [ ] 每个图表挂 ResizeObserver + dispose
- [ ] 空数据显式 `<Empty>`
- [ ] 修改主题后验证 `vendor/echarts-demo.html`

- [ ] 次要描述、辅助说明、示例标签与 Token 文案使用 `#595959`。

## 简体中文与浮层

- [ ] 日期月份和星期、时间快捷操作、筛选、分页、空态、确定和取消均为中文。
- [ ] 保持浮层使用欧拉 Token，主按钮无描边，复合控件聚焦只显示外框。
- [ ] 本地断网加载仍生效，vendor 含 `antd-zh-cn.js` 和 `dayjs-zh-cn.js`。

- [ ] 弹窗、确认气泡、通知与抽屉的外框圆角统一引用 `--radius-modal: 8px`。

- [ ] Windows 中文使用微软雅黑，macOS 中文使用苹方，英文和数字使用离线 Inter。
