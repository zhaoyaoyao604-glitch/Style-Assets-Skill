# 转换模式指南

> 当用户提供现有 HTML 文件时使用此流程。

## Step 1：全量扫描现有页面

读取用户提供的 HTML 文件，识别：

- **Antd 版本**：从 CSS/JS 引用判断
- **使用的组件**：Button, Table, Tag, Form, Modal...
- **硬编码颜色/间距**：非 token 值
- **字体使用**：font-family、组件字号/字重是否符合规范
- **资源引用**：Antd 版本与组件写法是否一致
- **CSS 修复状态**：是否有 overrides、内联 `<style>`、`setTimeout` 注入
- **ConfigProvider**：是否使用主题包裹
- **文本色值**：是否使用欧拉语义 token
- **欧拉组件**：是否已用 stat-card、button-tabs、Empty+empty-svg
- **ECharts**：是否注册 oula 主题、series 颜色是否硬编码

## Step 1.5：输出诊断报告（必须向用户展示）

```
📋 转换诊断报告

【基本信息】
- 原页面 Antd 版本：Antd X
- 目标版本：Antd 6.3.6
- 识别到的组件：Button, Table, Tag...
- 页面类型：列表页 / 表单页 / Dashboard / 详情页

【🔴 红线检查（10 条）】
1. vendor 资源齐全 → ❌ 缺失 xxx / ✅ 齐全
2. CSS 修复全注入 → ❌ 缺 xxx / ✅ 全有
3. KPI 卡用 stat-card → ❌ 裸 Statistic x 处 / ✅ 合规
4. 涨跌色仅看正负 → ❌ 负值写红 x 处 / ✅ 合规
5. 主色仅金色 token → ❌ 非金主色 x 处 / ✅ 合规
6. hover 微交互 → ❌ 非点击卡片有 hover / ✅ 合规
7. 数字滚动 useCountUp → ❌ 静态数字 x 处 / ✅ 合规
8. 卡片入场动画 → ❌ 缺失 / ✅ 已有
9. 图标用 Antd Icon → ❌ emoji x 处 / ✅ 合规
10. 布局完整性 → ❌ 缺 xxx / ✅ 合规

【🟡 文本色板检查】
- 硬编码色值 #xxx → 需替换为 var(--color-text-*)
- 非欧拉色板（#1890ff/#333/#666/#999）→ 替换为语义 token
- 金色主按钮默认、悬停和按下均无描边，文字使用 var(--color-primary-8)

【🟠 字体规范检查】
- 字体栈是否为欧拉标准 → ❌ / ✅
- 组件字号是否符合 token → ❌ 非规范字号 x 处 / ✅

【🔵 ECharts 检查】（无图表标注「不适用」）
- 是否注册 oula 主题 → ❌ / ✅
- series 颜色是否硬编码 → ❌ x 处 / ✅
- K 线涨跌色是否用 token → ❌ / ✅

【✅ 已识别需优化】
1. 原生 HTML 控件 → 替换为 Antd 组件
2. 删除无二次确认 → 加 Popconfirm
3. 表格无 loading/空态 → 补 loading + Empty
4. 多个 primary 按钮 → 保留 1 个
...（逐项列出）

【❌ 未识别到（无需优化）】
1. Emoji 图标 → 未检测到（已用 Antd Icons）
2. 状态纯文字 → 未检测到（已用 Tag）
...（逐项列出，让用户确认诊断完整）
```

## Step 2-8：转换执行

### Step 2：确认目标版本

统一使用 **Ant Design v6.3.6**。

### Step 3：替换资源引用

将原有 CDN 引用替换为 vendor 资源（路径用 `./vendor/`）：
- 移除原有 Antd CSS/JS CDN
- 添加 @nfjj 真实复写体系（变量层 → 复写层 → 全局/工具类）
- 添加 oula 审美层
- 添加 Antd v6 基础样式 + React + dayjs + Antd JS + icons + ECharts + Babel
- 添加兜底修复（从 [template.md](template.md) 获取 `<style>` + `setTimeout` 块）

### Step 4：转换组件写法

**Antd 组件 API 转换**：
- Tag：保持线框型，需要填色加 `tag-filled`，可点击加 `tag-clickable`
- Tabs：用 `items` 数组，按场景选型
- Breadcrumb：用 `items` 数组
- Modal/Drawer：用 `open`（非 `visible`）
- Button：检查 type 和 size

**欧拉特有组件转换**（必须补上）：
- 裸 `<Statistic>` → stat-card + 色块 + 图标 + useCountUp
- `<Button.Group>` 做页签 → button-tabs 独立组件
- 图表时间筛选 → range-tabs
- `<Empty>` 默认图 → vendor/empty-svg/ SVG
- 无入场动画 → oula-card-enter + 阶梯 delay
- 图表裸初始化 → `echarts.init(dom, 'oula')`
- KPI 数字瞬时 → useCountUp 包裹
- 涨跌指标 → 颜色仅看数值正负

### Step 5：包装 ConfigProvider

用 `<ConfigProvider theme={antdTheme} locale={oulaLocale}>` 包裹根组件，使用 `ReactDOM.createRoot()` 渲染。

### Step 6：替换硬编码颜色

- `#262626`/`#333` → `var(--color-text-strong)`
- `#595959`/`#666` → `var(--color-text)`
- `#8c8c8c`/`#999` → `var(--color-text-muted)`
- `#d68e10` → `var(--color-primary-6)`
- `#f0c45d` → `var(--color-primary-4)`
- 涨跌色 → `var(--color-rise)` / `var(--color-fall)`
- 背景/边框 → `var(--color-bg-*)` / `var(--color-border-*)`

### Step 7：应用兜底修复

从 [template.md](template.md) 获取 `<style>` + `setTimeout` 兜底修复块。

### Step 7.5：规则全量应用

按 SKILL.md 中 Phase 2 通用规则 + UX 原则速查表逐项检查：

**组件合规**：emoji → Antd Icons；原生控件 → Antd 组件；主操作按钮不用 small；Space 写法正确

**体验补强**：多 primary → 保留 1 个；三态设计；Popconfirm 包裹危险操作；金额千分位；空值 `-`；状态用 Tag；时间相对显示；手机号脱敏

**视觉品质**：页面背景 `var(--color-bg-layout)`；避免全渐变；统计卡用 stat-card；数据保留小数

**布局完整性**：minHeight:100vh；同列 Card 统一宽度；左右 padding 一致；表单按钮独立区

### Step 8：放置文件 + 验证

将转换后的 HTML 放在项目根目录（与 vendor/ 同级），通过 HTTP 服务器验证。

迁移时检查日期、时间、分页、下拉空态和弹窗文案。引用模板内的两份离线中文语言资源，并设置 `dayjs.locale("zh-cn")`。
