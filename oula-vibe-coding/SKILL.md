---
name: oula-vibe-coding
description: 基于欧拉设计系统（Oula Design System）快速生成或改造 Ant Design v6 页面的 Vibe Coding 技能。支持从零新建和旧页转换两种模式，离线可用、真正使用 Antd 组件、自动应用金色主题与 @nfjj 真实复写体系，内置 UX 原则、组件写法、页面模式与交付自检红线。
---

# 欧拉设计系统 — Vibe Coding Skill

> ## 🚨 交付硬门禁 · 10 条红线
>
> 以下任何一条违反 = 直接驳回。收工前必须按 [checklist.md](checklist.md) 逐条自检，结果以 ✓/✗ + 验证证据贴在最终回复。

| # | 类别 | 红线 |
|---|---|---|
| 1 | 基础设施 | vendor 必备件齐全：react(.production.min.js) / react-dom.production.min.js / antd(.min.js + antd.min.css) / icons.min.js / babel-standalone.min.js / dayjs.min.js / echarts.min.js + oula-echarts-theme.js（如图页面需要）/ **@nfjj 真实复写体系**：theme-variables.css + theme-variables-ext.css + theme-override.css + theme-global.css + theme-page-styles.css / oula 审美层：oula-patterns.css，缺一不可 |
| 2 | 基础设施 | @nfjj 真实复写 + oula 审美层全部引入：外部 `theme-override.css` + `theme-global.css` + `theme-page-styles.css` + `theme-variables.css` + `theme-variables-ext.css` + `oula-patterns.css`，缺一不可 |
| 3 | 反 AI 审美 | 概览卡（KPI）按需使用，非强制；使用时：无涨跌语义的并列指标按主题色板顺序取色；有涨跌语义的指标卡片颜色由数据正负决定：涨 `stat-card--up`(红)、跌 `stat-card--down`(绿) |
| 4 | 反 AI 审美 | **涨跌颜色仅看数值正负**：≥0 → `var(--color-rise)` 红，<0 → `var(--color-fall)` 绿；严禁以任何理由把负值类指标写死红色 |
| 5 | 反 AI 审美 | 主色仅用金色 token（`--color-primary-*` / `--gradient-primary-*`），禁止纯紫/纯靛/纯青当主色 |
| 6 | 反 AI 审美 | **仅可点击卡片**（有 onClick）才加 `.clickable-card` hover 上浮；stat-card / 纯展示 Card / 表格 Card 禁止加 `.clickable-card`；金色主按钮悬停切换金色渐变，无描边、无阴影、无位移 |
| 7 | 微交互 | 关键数字必须用 `useCountUp` 滚动入场 |
| 8 | 微交互 | 卡片必须挂 `oula-card-enter` 阶梯延迟入场动画 |
| 9 | 微交互 | 图标必须用 Antd Icon，禁止 emoji / unicode 符号 |
| 10 | 布局完整性 | 页面 `minHeight:100vh` + 背景色撑满；首屏单列高度 ≥ 视口 80%；同列 Card 宽度统一；筛选栏与下方主 Card 同宽对齐；无半屏空白 |


## 默认简体中文

所有页面默认使用简体中文（`zh-CN`）。使用 Ant Design 的 `zh_CN` 与 Day.js 的 `zh-cn`，不得依赖浏览器语言或在离线页面引用 CDN。页面预加载 `vendor/dayjs-zh-cn.js` 与 `vendor/antd-zh-cn.js`，并用 `locale={oulaLocale}` 包裹应用。日期、时间、分页、筛选、下拉空态、弹窗及气泡确认的可见操作文案、状态和占位符均使用中文。业务下拉用 Ant Design Select / Cascader / Dropdown，避免原生选择框出现系统色。

弹窗和气泡的主操作使用金色渐变、4px 圆角及无描边样式。输入控件在聚焦或校验时只显示外层语义状态框。消息、通知与提示条使用欧拉 `--ant-color-info/success/warning/error` 及对应底色。在 React `App` 上下文内调用消息、通知和弹窗实例，以继承主题与语言。

## 概述

Windows 中文使用微软雅黑（Microsoft YaHei），macOS 中文使用苹方（PingFang SC）。英文和数字优先使用随包离线提供的 Inter。引入 `theme-global.css` 并保留模板中设置平台标记的脚本，图表和组件主题复用 `--oula-font-family`。

弹窗外框统一使用 `--radius-modal: 8px`，包括 Modal、确认气泡、Popover、通知和抽屉。弹窗内的按钮与输入控件沿用各自的圆角 Token。

正文和标题使用 `#262626`。次要描述、辅助说明、示例标签与 Token 名称和色值统一使用 `#595959`。占位和禁用状态使用各自的状态 Token。

帮助用户使用欧拉设计系统快速生成或转换 Ant Design 页面。
**核心特性：离线可用、真正的 Antd 组件、设计规范自动应用。**

- **新建模式**：从零生成符合欧拉规范的 HTML 页面
- **转换模式**：将现有 HTML 页面改造为欧拉规范风格

## 内置资源包

Skill 目录 `~/.qoder/skills/oula-vibe-coding/resources/`：

```
resources/
├── vendor/                     # Antd v6.3.6 + React + ECharts + @nfjj 真实复写
│   ├── antd.min.js + antd.min.css
│   ├── react.production.min.js + react-dom.production.min.js
│   ├── dayjs.min.js
│   ├── icons.min.js
│   ├── babel-standalone.min.js
│   ├── echarts.min.js + oula-echarts-theme.js
│   ├── echarts-demo.html
│   ├── empty-svg/
│   ├── theme-variables.css + theme-variables-ext.css
│   ├── theme-override.css
│   ├── theme-global.css + theme-page-styles.css
│   └── oula-patterns.css
├── DESIGN.md
└── PAGE_PATTERNS.md
```

## 初始化规则

生成页面前，**检查当前工作目录是否存在 `vendor/` 目录**：
- **已有 `vendor/`** → 直接使用，跳过初始化
- **没有 `vendor/`** → 从 Skill 内置资源复制一次：

```bash
SKILL_DIR="$HOME/.qoder/skills/oula-vibe-coding/resources"
mkdir -p vendor/empty-svg
cp "$SKILL_DIR/vendor/"*.css "$SKILL_DIR/vendor/"*.js vendor/
cp -R "$SKILL_DIR/vendor/empty-svg/" vendor/empty-svg/
# 复制后必须验证
ls vendor/antd.min.js vendor/theme-override.css vendor/oula-patterns.css vendor/echarts.min.js || echo "ERROR: 关键文件缺失！"
```

> 生成的 HTML 文件直接放在项目根目录（与 `vendor/` 同级），通过 `./vendor/` 引用资源。
> 多个页面共用同一份 vendor，不需要每次复制。
>
> **⚠️ 复制注意**：含子目录的源用 `cp -R`；按文件类型分开复制；复制后用 `ls` 验证。

## 工作流程

### Phase 0：模式判断

- 用户提供现有 HTML 文件路径 → **转换模式**：读取 [conversion.md](conversion.md)
- 否则 → **新建模式**：读取 [template.md](template.md) 获取骨架模板

### Phase 1：骨架生成（新建模式）

1. 从 [template.md](template.md) 获取完整 HTML 骨架（含资源引入 + CSS 修复 + 主题配置）
2. 在 `<script type="text/babel">` 的 `// 页面代码` 位置编写页面组件
3. 将 HTML 放在项目根目录（与 `vendor/` 同级）

### Phase 1.5：主题语义识别（写代码前的思考闸口）

执行 Phase 2 前必须先回答：

1. **业务实体是什么？** 任务 / 订单 / 工单 / 客户 / 资产……
2. **它的独特属性是什么？**（选 3 个最关键的：生命周期、优先级、归属、时间、数值、关系）
3. **它的核心动作是什么？**（创建 / 分配 / 流转 / 审批 / 关闭 / 归档 / 导出）

> **反模板自检**：如果把页面的业务实体换成另一个，页面还成立吗？如果成立 → 通用模板，重新挖业务独特性。

**语义 → 组件映射**：

| 业务属性 | 首选 | 禁用 |
|---|---|---|
| 生命周期（有顺序） | Steps / Timeline | 仅靠卡片背景色 |
| 生命周期（无顺序） | Tag | Steps |
| 优先级（≤4级） | Tag + 语义色 | Progress |
| 归属（人） | Avatar | 纯文字 |
| 归属（团队） | Tag + icon | Avatar 人像 |
| 时间（截止日） | Tag + 语义色 | 纯日期文本 |
| 数值（金额） | Statistic | 普通段落 |
| 进度 | Progress | 自定义进度条 |
| 关系（父子） | Tree | 缩进+自定义图标 |
| 状态流转（操作） | Dropdown | 一排 Button |

### Phase 2：页面生成规则

#### 通用规则

1. **禁止硬编码颜色**：必须用 `var(--xxx)` 引用 token
2. **禁止硬编码间距**：用 `var(--space-*)` 变量
3. **金色主按钮**：默认、悬停和按下均无描边，文字使用 `var(--color-primary-8)`
4. **涨跌颜色仅看正负**：≥0 → `var(--color-rise)` 红，<0 → `var(--color-fall)` 绿
5. **使用 Antd 组件**：从 `antd` 全局对象解构，不需要 import
6. **页面标题色**：`var(--color-text-strong)` #262626
7. **正文文字色**：`var(--color-text)` #595959
8. **辅助文字色**：`var(--color-text-muted)` #8C8C8C
9. **禁止 emoji 图标**：所有图标用 Antd Icon
10. **空状态用自定义 SVG**：`vendor/empty-svg/` 下的 SVG
11. **必须用 Antd 原生组件**：DatePicker / Switch / Select / Modal 等，禁止原生 HTML 控件
12. **按钮尺寸合理**：主操作用默认 32px，不用 small
13. **布局对齐**：筛选栏 `Form layout="inline"`；间距用 `var(--space-*)`
14. **Space 间距正确**：`size={12}` 数字形式，禁止 `size="large"` / `"middle"`，禁止 `display: 'block'`
15. **ECharts 必须注册欧拉主题**：`echarts.init(dom, 'oula')`

#### Tabs 设计规范

| 类型 | 写法 | 适用场景 |
|---|---|---|
| 常规页签 (Line) | `<Tabs>` 默认 | 多个大区域切换，≤7 项 |
| 选项卡 (Card) | `<Tabs type="card">` | 紧凑区域，卡片内 |
| 侧边页签 (Side) | `<Tabs tabPosition="left">` | 页签多，横向空间足 |
| 按钮选项卡 (Segmented) | `<Segmented>` | 最小层级内容切换 |
| 按钮页签 (button-tabs) | 独立组件 → [components.md](components.md) | 二级及以下层级 |
| 时间范围页签 (range-tabs) | 独立组件 → [components.md](components.md) | 图表时间范围筛选 |

**选型决策**：
1. 主要页面分区 → 常规页签
2. 页签 > 7 个或高度受限 → 侧边页签
3. 二级及以下 + 空间紧凑 → 按钮页签
4. 图表时间范围 → range-tabs
5. 多选/状态过滤 → 用 Checkbox.Group 或 Tag

**反例**：
- ❌ InkBar 全圆角 `999px` → 设计稿要求 `3px 3px 0 0`
- ❌ 数字标用 Badge 默认浮层定位 → 必须 inline 平铺 `position: static`
- ❌ 按钮页签用 Segmented 实现 → 是独立组件
- ❌ `tabBarStyle={{ marginBottom: 0 }}` + `bodyStyle={{ paddingTop: 0 }}` → TabBar 紧贴内容
- ❌ 依赖 Antd 默认 `.ant-tabs-nav` margin → theme-override.css 已置 0，必须在 setTimeout 层补 `margin-bottom: 16px`

#### v6 专属规则

- `<ConfigProvider theme={antdTheme} locale={oulaLocale}>` 包裹根组件
- `ReactDOM.createRoot()` 渲染
- dayjs 必须在 antd JS 之前加载
- Modal/Drawer 用 `open`（非 `visible`）
- Tabs / Breadcrumb 用 `items` 数组（非子组件）

#### v6 CSS-in-JS 覆盖策略

1. **@nfjj 真实复写**（`vendor/theme-override.css`）：覆盖大部分组件样式
2. **兜底修复**（`setTimeout` 延迟 300ms 注入）：处理 CSS-in-JS 运行时残留
3. 骨架模板（[template.md](template.md)）已包含完整修复，生成时直接沿用

#### UX 设计原则（速查 → 详见 [ux-principles.md](ux-principles.md)）

| # | 原则 | 核心要求 |
|---|---|---|
| 1 | 信息层级 | 1个H1、1个primary按钮、stat-card等大+色块+图标、数值默认黑 |
| 2 | 三态设计 | Loading/Empty/Error 三态完备；Empty用自定义SVG+CTA |
| 3 | 操作反馈 | 异步loading+message反馈；危险操作Popconfirm |
| 4 | 数据呈现 | 千分位、空值`-`、相对时间+Tooltip、Tag状态、涨跌红绿 |
| 5 | 可发现性 | 主操作靠右、行操作≤3个、危险操作Dropdown末尾+danger |
| 6 | 响应式 | scroll={{x:1200}}、fixed主键/操作列、xs/sm/md/lg断点 |
| 7 | 表单防误丢 | dirty+Modal.confirm；独立页面无面包屑无返回 |
| 8 | 交互五态 | default/hover/active/focus/disabled 完备 |
| 9 | 空间节奏 | 页面24px、卡片12px、元素16px、var(--space-*) |
| 10 | 微交互 | 入场opacity+translateY、数字滚动、可点击Card微上浮 |
| 11 | 反AI审美 | 避免无差异统计卡、全渐变、紫蓝主色、完美整数 |
| 12 | 布局完整性 | minHeight撑满、同列统一、等高、表单按钮独立、sticky底部 |

#### 数据呈现标准

| 类型 | 错误 | 正确 |
|---|---|---|
| 金额 | `1234567` | `¥1,234,567` |
| 百分比 | `0.1128` | `11.28%` |
| 空值 | `null` / `暂无` | `-` |
| 时间（近期） | `2024-01-15 14:30` | `3小时前` + Tooltip(绝对) |
| 状态 | 纯文字 | `<Tag color="success">已完成</Tag>` |
| 涨跌 | 黑色 | `<span style={{color:'var(--color-rise)'}}>↑ +11.28%</span>` |
| 手机号 | `13812345678` | `138 1234 5678` |
| 身份证 | 全明文 | `110101********1234` |

#### ECharts 使用规范

1. **必须传主题**：`echarts.init(dom, 'oula')`
2. **涨跌色不许硬编码**：用 `getComputedStyle` 读取 CSS 变量
3. **多系列按序用图表色板**：`--color-chart-linear-1~10` 或 `--color-chart-surface-1~10`
4. **正负关系用红绿搭配**：逐条按数值正负赋色
5. **单series多数据点禁止逐条itemStyle覆色**（类别场景拆多series让主题分配）
6. **resize 挂 ResizeObserver**，卸载调 `chart.dispose()`
7. **CSS 变量必须 getComputedStyle 解析**：ECharts 不认识 `'var(--xxx)'` 字符串
8. **tooltip/字体不写死**：由主题接管
9. **空数据显式 `<Empty>`**
10. **容器 `width:'100%'`**，高度可固定（240/320/400）

**标准接入模板**：
```jsx
function useEChart(option, deps = []) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!ref.current) return;
    const chart = echarts.init(ref.current, 'oula');
    chart.setOption(option);
    const ro = new ResizeObserver(() => chart.resize());
    ro.observe(ref.current);
    return () => { ro.disconnect(); chart.dispose(); };
  }, deps);
  return ref;
}
```

#### 组件检查清单（每次生成/转换时必须逐项确认）

| 组件 | 检查要点 |
|---|---|
| Button | 主操作只能 1 个 primary；主操作用默认尺寸，不能用 small |
| Table | `scroll={{x:1200}}`；fixed 主键列左+操作列右；ellipsis 长文本；内嵌表格 Card body padding 四边 ≥ 8px |
| Tabs | 按场景选型（line/card/side/segmented/button-tabs/range-tabs）；InkBar `border-radius: 3px 3px 0 0` |
| Empty | 必须用 `vendor/empty-svg/` 自定义 SVG |
| Tag | 默认线框型；涨跌用 `tag-rise`/`tag-fall`；可点击加 `tag-clickable`；带图标收紧间距 |
| Form | 筛选栏 `layout="inline"`；`validateTrigger={['onBlur']}` |
| Space | `size={12}` 数字形式；禁止 `size="large"`/`"middle"`；禁止 `display:'block'` |
| Modal/Drawer | 用 `open` 属性（非 `visible`） |
| Pagination | `showSizeChanger` + `showTotal` |
| Breadcrumb | 用 `items` 数组（非子组件） |
| Statistic | KPI 场景必须用 stat-card 包裹，禁止裸用 |
| Timeline | 圆点颜色需排除 Steps 金色主题泄漏 |
| Radio.Group solid | 选中态透明底+金色边框+金色文字 |
| 主按钮文字 | 深金色 `var(--color-primary-8)`，不是白色 |
| stat-card | 等大尺寸 + 色块 + 图标；数值默认黑色；不可用 valueStyle 给数值上色 |
| 可点击卡片 | 有 onClick 才有 hover 上浮；stat-card/表格 Card 不加 `.clickable-card` |

### Phase 3：生成页面

1. 按 Phase 2 规则生成完整 HTML
2. 写法示例按需查阅 [components.md](components.md)
3. 页面模式骨架按需查阅 [PAGE_PATTERNS.md](resources/PAGE_PATTERNS.md)

### Phase 4：交付前自检

> 读取 [checklist.md](checklist.md) 执行完整自检。

**必须完成**：
1. 将 checklist.md 中 10 条红线的逐条结果（✓/✗ + 验证证据）贴在最终回复
2. 任何一条 ✗ 都不允许提交，必须先修复再交付

## 参考资源

- 骨架模板：[template.md](template.md)
- 转换模式：[conversion.md](conversion.md)
- 组件写法：[components.md](components.md)
- UX 原则：[ux-principles.md](ux-principles.md)
- 自检表：[checklist.md](checklist.md)
- 设计规范：`resources/DESIGN.md`
- 实现 AI 面性或 AI 线性按钮时，读取设计规范的「AI 操作按钮」小节。
- 页面模式：`resources/PAGE_PATTERNS.md`
- ECharts 主题验证：`resources/vendor/echarts-demo.html`

> **⚠️ file:// 协议限制**：生成的 HTML 不能直接双击打开，必须通过 HTTP 服务器访问。
> 运行 `python3 -m http.server 8765` 启动本地服务器。
