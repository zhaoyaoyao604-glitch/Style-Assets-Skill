# Design System Inspiration of 欧拉 (Oula)

## 1. Visual Theme & Atmosphere

欧拉设计系统服务于金融/资管类中后台产品。整个视觉系统围绕一个核心命题展开：**如何在数据密集的界面上，用金色建立信任感，而不落入"浮夸"的陷阱？**

答案是克制的金色。金色渐变仅出现在主按钮、选中态、进度条等需要用户行动的触点上——它是"行动的邀请"，不是"装饰的炫耀"。页面的其余部分几乎是消色差的：`#FAFAFA` 的浅灰背景、`#FFFFFF` 的白色卡片、`#262626` 和 `#595959` 的中性文字色。金色在这些中性色调中精确地闪光，就像金融世界的信用——不常露面，但每次出现都有分量。

**Key Characteristics:**
- 金色渐变主色（#F9DF9C → #EBC07B, 135deg）仅用于行动触点——主按钮、选中行、进度条、选中标签页指示器
- 主按钮文字色是深金色 #B06B04 而非白色——金底金字的"沉稳感"而非"对比感"
- 中性色主导的画布：页面背景 #FAFAFA、卡片 #FFFFFF、文字 #262626/#595959 两级灰阶
- 阴影使用深蓝调 rgba(16, 43, 80, 0.06) 而非纯黑——冷色调的商务阴影，与金色形成冷暖平衡
- 信息层级靠字号和字重区分（20px/600 → 14px/regular → 12px/regular），绝不用透明度或色阶深浅
- 紧凑但有序：24px 容器内边距、16px 区块间距、12px 元素间距——中后台的数据密度感，而非消费级的留白奢侈

## 2. Color Palette & Roles

### Primary — 金色 (Gold)
金色是这个设计系统的灵魂，不是蓝色。主色种子 #D68E10，10 级色阶从最浅 #FFFAE6 到最深 #3D1F00。

| Level | Hex | Role |
|-------|-----|------|
| 1 | #FFFAE6 | 浅金背景、选中行底色、选中态角标背景 |
| 2 | #FFEEB5 | 次级背景、hover 行底色 |
| 3 | #FCDE8B | 输入框 focus 边框色 |
| 4 | #F0C45D | 勾选框/Radio/Switch 填色、日期选中态 |
| 5 | #E3A934 | hover 态交互色 |
| 6 | #D68E10 | **种子色**、主色、页签指示器、链接色 |
| 7 | #B06B04 | 主按钮文字色（深金，非白色） |
| 8 | #8A4E00 | 次级重要按钮文字色 |
| 9 | #633500 | 深金强调 |
| 10 | #3D1F00 | 极深金 |

### 金色渐变系统 (135deg)
| State | Gradient | Use |
|-------|----------|-----|
| Default | #F9DF9C → #EBC07B | 主按钮默认、选中态、进度条、分页当前页 |
| Hover | #FAE7B9 → #F1D3A2 | 主按钮 hover、Radio hover、Switch hover |
| Active | #DAC288 → #CEA86C | 主按钮按下、active 状态 |
| Disabled | #FCF0D2 → #F5E2C3 | 主按钮禁用 |

### Secondary — 蓝色 (Blue)
辅色，用于辅助信息、信息态标签、图表第一色。

| Level | Hex | Role |
|-------|-----|------|
| 6 | #296CD1 | 辅色种子、信息态标签 |
| 1 | #F0F8FF | 蓝色浅底、标签背景 |

### Semantic Colors
| Color | Seed | Role |
|-------|------|------|
| Success 绿 | #00B99A | 成功、完成、已确认 |
| Warning 橙 | #F77224 | 警告、待处理 |
| Error 红 | #F54940 | 错误、失败、危险操作 |

### Neutral Scale
| Token | Hex | Role |
|-------|-----|------|
| `--color-text-strong` | #262626 | 所有标题、强调文字 |
| `--color-text` | #595959 | 正文、次级信息 |
| `--color-text-muted` | #595959 | 辅助说明、示例标签、Token 文案 |
| `--color-border` | #D9D9D9 | 标准边框 |
| `--color-border-soft` | #E5E5E5 | 次级边框 |
| `--color-bg-page` | #FAFAFA | 页面背景 |
| `--color-bg-card` | #FFFFFF | 卡片/容器背景 |
| `--color-bg-muted` | #F5F5F5 | 浅灰背景、选中态背景 |

### Extended Palette (7-level)
| Series | Seed | Use |
|--------|------|-----|
| Cyan 青 | #13C2C2 | 图表色、特殊标签 |
| Gold 黄 | #FAAD14 | 注意标签 |
| Magenta 洋红 | #EB2F96 | 特殊标签 |
| Purple 紫 | #722ED1 | 特殊标签 |

### Chart Color Palette
- **Linear**: `--color-chart-linear-1` (#2080E0) through `--color-chart-linear-10` (#879EBB) — 折线/柱状图主色
- **Surface**: `--color-chart-surface-1` through `--color-chart-surface-10` — 面积图填充色（85% 不透明度）
- **Gradient**: `--color-chart-gradient-1` through `--color-chart-gradient-10` — 面积图渐变填充（40%→16% 透明度）
- **Neutral**: Title #262626, Label #595959, Axis rgba(0,0,0,45%), Grid rgba(0,0,0,15%)

## 3. Typography Rules

### Font Family
- **字体栈**：Windows 中文使用微软雅黑（Microsoft YaHei），macOS 中文使用苹方（PingFang SC）。英文和数字优先使用随包离线提供的 Inter。引入 `theme-global.css` 并保留模板中设置平台标记的脚本，图表和组件主题复用 `--oula-font-family`。
- **Monospace**: 系统默认等宽字体（用于代码/数值）

### Hierarchy

| Role | Size | Weight | Line Height | Token |
|------|------|--------|-------------|-------|
| 页面大标题 | 30px | 600 | 45px | — |
| 页面标题 | 20px | 600 | 30px | `--color-text-strong` |
| 卡片标题 | 16px | 600 | 24px | `--color-text-strong` |
| 正文 | 14px | 400 | 21px | `--color-text` |
| 辅助文本 | 12px | 400 | 18px | `--color-text-muted` |
| 大数字（Statistic） | 36px | 500 | 45px | — |
| 标签文字 | 12px | 400 | 18px | Tag 语义色 |

### Principles
- **三层字重，严格分工**：400（正文阅读）、500（数值/交互）、600（标题/强调）。不用 700。
- **层级靠字号和字重，不靠颜色**：所有标题统一 #262626，不通过色阶深浅区分。
- **不使用透明度做文字层级**：每级文字有确定的 HEX 值，不是 black+opacity。

## 4. Component Stylings

### Primary Button (金色渐变)
- Background: `var(--gradient-primary-1)` (#F9DF9C → #EBC07B, 135deg)
- Text: #B06B04（深金色，非白色！）
- Border: none
- Shadow: `0 2px 8px rgba(240, 196, 93, 0.3)`（金色光晕）
- Hover: gradient-primary-2, shadow 去掉
- Active: gradient-primary-3, shadow 减弱
- Disabled: gradient-primary-4, 文字 50% 透明
- Height: 24px(sm) / 32px(md) / 40px(lg)

### Secondary Button (白底灰边)
- Background: #FFFFFF
- Border: 1px solid #D9D9D9
- Text: #262626
- Hover: bg #F0F0F0, border 不变
- Active: bg #E5E5E5, border 不变
- **次按钮 hover/active 是中性色变化，不变金色！**

### Secondary-Important Button (浅金渐变)
- Background: gradient-primary-2（比主按钮更浅的金色渐变）
- Text: #8A4E00
- 用于次要但需突出的操作

### Text Button
- Text: #262626
- Hover bg: rgba(0, 0, 0, 0.06)（black 6%）
- Active bg: rgba(0, 0, 0, 0.10)（black 10%）

### Link Button
- Text: #D68E10 (primary-6)
- Hover bg: rgba(0, 0, 0, 0.06)

### Dashed Button
- 同 Secondary Button，但 border-style: dashed, border-color: rgba(0, 0, 0, 0.15)

### Cards
- Background: #FFFFFF
- Border: 1px solid #F0F0F0
- Border Radius: 8px (`--radius-card`)
- Shadow: `0 2px 10px rgba(16, 43, 80, 0.06)`（深蓝调微阴影）
- Card Head: min-height 48-50px, padding 0 24px, 底部边框 #F0F0F0
- Card Body: padding 24px
- **不要给 Card 写额外的圆角和阴影——主题已注入**

### Inputs
- Default border: #D9D9D9
- Hover bg: #F0F0F0
- Focus border: #FCDE8B (primary-3, 金色)
- Focus shadow: `0 0 0 2px rgba(240, 196, 93, 0.12)`（金色光圈）
- Disabled bg: #F5F5F5
- Error border: #FFC7BD (error-3)
- Height: 24px(sm) / 32px(md) / 40px(lg)
- Border Radius: 4px

### Tabs (页签)
- Default text: #595959
- Hover text: #262626, bg #FAFAFA
- Active text: #262626, font-weight: 600, bg #F5F5F5
- Indicator: 3px height, #D68E10 金色, border-radius 999px
- Sizes: 大 48px / 中 40px(默认) / 小 32px
- Badge 选中态: bg #FFFAE6, text #D68E10

### Tags (标签)
- Height: 20px, pill radius 56px, font-size 12px
- 9 color series: 灰/绿/红/黄/蓝/橙/青/洋红/紫
- Default (gray): bg rgba(0,0,0,6%), border rgba(0,0,0,15%), text #595959
- **两种样式**：线框型（透明底+彩色边框） / 填色型（彩色底+无边框）
- **交互规则**：普通标签纯展示，无 hover/点击效果；仅 `.tag-clickable` 类标签支持 hover 交互（浅色底变化+cursor:pointer）且带右箭头
- **使用约束：同类信息不可混用线框/填色风格**——如果一类信息用线框标签表达，不要混入填色标签，保证同一区域内风格一致性

### Table
- Header bg: #FAFAFA, text #262626/600
- Selected row: rgba(255, 250, 230, 0.4)（金色浅底）
- Hover row: rgba(255, 238, 181, 0.2)（金色更浅）
- Border: #F0F0F0

### Checkbox / Radio / Switch / Slider
- Checked/filled state uses gradient-primary-1（金色渐变）
- Border unchecked: primary-4 (#F0C45D)
- Hover border: primary-5 (#E3A934)

### Select / DatePicker / Cascader / TreeSelect
- Focus border: primary-4, shadow rgba(240, 196, 93, 0.12)
- Selected item bg: rgba(255, 250, 230, 0.5)
- Active item bg: rgba(255, 238, 181, 0.3)

### Modal / Drawer / Popover
- Border Radius: 8px
- Footer buttons: 8px gap

### Tooltip
- **保留 Antd 原生深色半透明风格，不覆盖背景色**

### Progress (line type)
- Track bg: rgba(255, 250, 230, 0.5)（金色浅底）
- Fill bg: gradient-primary-1（金色渐变）

### Pagination
- Active page: gradient-primary-1 bg, primary-7 text, transparent border

### Steps
- Process step icon: gradient-primary-1 bg
- Finish step icon: rgba(255, 250, 230, 0.5) bg, primary-4 icon
- Finish connector: gradient-primary-1

### Skeleton
- Shimmer gradient: 金色系 (rgba(255, 250, 230, 0.5) → rgba(255, 238, 181, 0.3) → rgba(255, 250, 230, 0.5))

### Empty (空状态)
- 9种场景图标 + 1个通用图标：搜索/路演/收藏/数据/权限/通知/点评/联系人/网络/通用
- 推荐尺寸：72px (移动端) / 108px (桌面端默认) / 144px (突出展示)
- 色彩规范：所有图标使用统一渐变色 — 主渐变 #F5F9FF → #C4D5ED / 次渐变 #DAE5F5 → #C4D5ED，填充透明度 0.5
- 文案规范：主标题（简洁说明空状态原因）+ 辅助说明（可选，提供操作建议），语气友好，避免技术术语
- 操作按钮（可选）：搜索→重新搜索、数据→刷新数据、网络→重新加载、权限→申请权限等
- **必须使用 `EMPTY_ICONS` 组件，禁止手动硬编码 SVG 路径**
- 完整使用规范见 `EMPTY_STATE_GUIDE.md`

### AI 操作按钮

两种 AI 按钮均使用 4px 圆角、400 常规字重和项目字体。悬停及按下保持尺寸和位置稳定，键盘聚焦保留可见轮廓。

- **AI 面性**用于「AI生成」。高 32px，左右内边距 16px，文字 14px / 22px，白字，宽度随文案。可用态无描边，使用纯文字。
- **AI 线性**用于「开启新对话」。高 40px，示例宽 244px，文字 16px / 19px，16px 对话加号图标和文字间隔 4px，整体居中。1px 描边、文字和图标均用 #1267D9 到 #5723FA 的渐变，角度分别为 100deg、160deg 和 136deg。

| 状态 | AI 面性 | AI 线性 |
| --- | --- | --- |
| 默认 | 248deg 渐变，#9D78F5 0%、#317BE4 50%、#3ECEF8 100% | 白底，保留渐变描边、文字和图标 |
| 悬停 | 248deg 渐变，#B193F7 0%、#5E95EA 50%、#65D8F9 100% | 白底叠加 rgb(95 122 235 / 6%)，保留渐变描边、文字和图标 |
| 按下 | 248deg 渐变，#7E60C4 0%、#2A62B7 50%、#32A5C6 100% | 白底叠加 rgb(95 122 235 / 10%)，保留渐变描边、文字和图标 |
| 禁用 | #F5F5F5 底、1px #D9D9D9 边框、#BFBFBF 字，保持 32px 高 | #F5F5F5 底、1px #D9D9D9 边框、#BFBFBF 字和图标，保持 40px 高 |

禁用态使用原生 disabled。渐变描边可用背景分层实现，四角跟随按钮圆角。

### AppButton (按钮封装)
- 7种变体：primary / secondary / secondary-important / page-primary / danger / text / dashed
- 3种尺寸：sm(24px) / md(32px) / lg(40px)
- 封装 Antd Button，自动映射 variant→antd type
- **页面中按钮应优先使用 AppButton，而非直接使用 Antd Button**
- 主按钮和页面主按钮均使用金色渐变，文字色为深金色 #B06B04

## 5. Layout Principles

### Spacing System
Base unit: 4px. The scale is intentionally non-linear — it emphasizes the 16px and 24px beats.

| Token | Value | Role |
|-------|-------|------|
| `--space-xs` | 4px | 图标与文字间距 |
| `--space-sm` | 8px | 按钮组、图标按钮之间 |
| `--space-md` | 12px | 表单行距、卡片内元素 |
| `--space-base` | 16px | **标准节奏**——区块之间、卡片之间 |
| `--space-lg` | 20px | — |
| `--space-xl` | 24px | **容器内边距**——页面、卡片体 |
| `--space-2xl` | 32px | — |
| `--space-3xl` | 40px | — |
| `--space-4xl` | 48px | — |

### Grid & Container
- Max content width: ~1400px, auto margin center
- Row gutter: [12, 12]
- Content padding: 24px

### Layout Constants
| Token | Value | Role |
|-------|-------|------|
| `--header-height` | 64px | 顶栏高度 |
| `--tabs-height` | 36px | 页签栏高度 |
| `--sider-width` | 176px | 侧边栏宽度 |
| `--content-padding` | 24px | 内容区内边距 |

### Whitespace Philosophy
- **12px 是心跳节奏**：区块之间、卡片之间统一 12px
- **24px 是呼吸空间**：容器内边距、卡片体
- **不是消费级的大留白**：这是数据密集的中后台，空间给信息用，不给"氛围"用
- **金色只点睛，不铺满**：金色渐变出现在行动触点，不会作为大面积背景或装饰

### Border Radius
- 4px (`--radius-button`): 按钮、输入框、内嵌元素、标签页 hover 区域
- 8px (`--radius-card`): 卡片、弹窗、下拉菜单
- 56px (`--tag-radius`): 标签（胶囊形）
- 999px: 页签指示器、分页器选中项

### Page Structure (Top to Bottom)
1. **Page Header**: 标题 + 描述 + 操作按钮（flex space-between）
2. **Content Blocks**: 用 Card 包裹，Row gutter=[12,12]

**AI 只生成核心内容区块，不生成：** 面包屑、顶部导航、侧边导航、页签栏、Layout 壳子。这些由项目统一模板拼接。

弹窗外框统一为 8px（`--radius-modal`）。

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | No shadow | 页面背景 #FAFAFA |
| Card | `0 2px 10px rgba(16, 43, 80, 0.06)` | 标准卡片——深蓝调微阴影 |
| Dropdown | `--shadow-medium`: `0 6px 16px rgba(0, 0, 0, 0.08)` | 下拉菜单、浮层 |
| Modal | `--shadow-heavy`: `0 9px 28px rgba(0, 0, 0, 0.05)` | 弹窗 |
| Button hover | 无阴影或轻微提升 | 主按钮默认有金色光晕，hover 去掉 |
| Focus ring | `0 0 0 2px rgba(240, 196, 93, 0.12)` | 输入框焦点——金色光圈 |

**Shadow Philosophy**: 阴影是克制的，深蓝调 rgba(16, 43, 80, 0.06) 而非纯黑——与金色主色形成冷暖对比。不用 Material Design 式的多层阴影叠加，保持界面清爽。唯一的"重量"来自金色光晕（主按钮 shadow），它既是阴影也是品牌表达。

## 7. Motion & Animation

| Property | Value | Use |
|----------|-------|-----|
| Color/背景过渡 | `transition: all 0.2s ease` | 按钮、标签、输入框状态切换 |
| 阴影过渡 | `transition: box-shadow 0.2s ease` | 卡片 hover |
| 页签切换 | `transition: background 0.2s, color 0.2s` | 页签 hover/active |
| 弹窗出现 | scale(0.96) → scale(1) + opacity 0→1, 0.2s | Modal/Drawer |
| 骨架屏动画 | `background-size: 400% 100%`, 金色系 shimmer | Skeleton loading |
| Spin 旋转 | 标准旋转动画，渐变金色 | Loading spinner |

**禁用**:
- 页面级加载动画（全屏 spin 除外）
- 弹跳/bounce 效果
- 夸张的 transform 动画
- 超过 0.3s 的过渡时长

## 8. Do's and Don'ts

### Do
- 使用金色渐变表达"行动邀请"——主按钮、选中态、进度条
- 使用深蓝调阴影（rgba(16, 43, 80, 0.06)）建立层次
- 所有颜色引用 `theme-variables.css` / `theme-variables-ext.css` 中的 CSS 变量
- 页面标题和正文统一 #262626，辅助 #595959
- 使用金色光圈（rgba(240, 196, 93, 0.12)）作为输入框 focus 反馈
- 次按钮 hover/active 使用中性色变化，不变金色
- 主按钮文字色用深金色 #B06B04，不用白色
- 卡片用 8px 圆角，按钮/输入框用 4px 圆角
- 间距使用 Token：16px 区块间距、24px 容器内边距

### Don't
- 不要给金色渐变加白色文字——金底金字是品牌特色，金底白字是"普通渐变按钮"
- 不要用透明度做文字层级区分——每级有确定的 HEX 值
- 不要给 Antd 组件写内联 style 覆盖颜色——主题已通过三层架构注入
- 不要重复定义 antd-overrides.css 已覆盖的样式
- 不要用纯黑 rgba(0,0,0) 做阴影——深蓝调是品牌的一部分
- 不要用消费级的大留白——中后台需要信息密度
- 不要给 Card 写额外的圆角和阴影
- 不要写面包屑/导航/页签——项目统一处理
- 不要用 Tooltip 覆盖背景色——保留 Antd 原生深色风格
- 不要给 Progress 的圆形/仪表盘类型写浅金背景——只限 line 类型

## 9. Responsive Behavior

### Breakpoints
| Name | Width | Key Changes |
|------|-------|-------------|
| Desktop | ≥1280px | 侧边栏展开 176px，表格全列展示 |
| Tablet | 768–1279px | 侧边栏收起为图标，表格关键列优先 |
| Mobile | <768px | 侧边栏隐藏，筛选区折叠为 Drawer，表格横向滚动 |

### Touch Targets
- 按钮高度最小 32px（md）
- 表格行内操作使用文字按钮，间距 8px
- 移动端筛选区折叠到 Drawer 中

### Collapsing Strategy
- 页面标题：20px 保持不变
- 筛选区：Inline Form → Drawer
- 表格：横向滚动或关键列优先
- 统计卡片：3 列 → 2 列 → 1 列
- 页面操作按钮：文字+图标 → 仅图标

## 10. Agent Prompt Guide

### Quick Color Reference
- Primary CTA: 金色渐变 #F9DF9C → #EBC07B (135deg), 文字 #B06B04
- Background: #FAFAFA (page), #FFFFFF (card)
- Heading text: #262626
- Body text: #595959
- Muted text: #595959
- Border: #D9D9D9 (standard), #F0F0F0 (soft)
- Focus ring: rgba(240, 196, 93, 0.12) 金色光圈
- Shadow: rgba(16, 43, 80, 0.06) 深蓝调
- Selected row: rgba(255, 250, 230, 0.4) 金色浅底

### Example Component Prompts

**列表页**：
> "生成一个机构管理列表页。页面头：标题'机构列表'（20px/600/#262626）+ 描述'共 128 家机构'（14px/#595959），右侧'新增机构'主按钮（金色渐变背景 #F9DF9C→#EBC07B，文字 #B06B04）和'导出'次按钮（白底 #D9D9D9 边框，#262626 文字）。筛选区 Card：搜索框 280px + 状态下拉 180px + 查询主按钮。表格 Card：机构名称、类型、状态（Tag 胶囊形）、联系人、操作（文字按钮）。不要生成面包屑、导航、页签。"

**Dashboard 工作台**：
> "生成一个数据概览工作台。页面头：标题'机构概览'，右侧'更多数据'文字按钮。3 个统计卡片并排（Col span={8}），数值 24px/500，前缀图标与数值同色，后缀 Tag。下方筛选 Card + 表格 Card。选中行使用金色浅底 rgba(255, 250, 230, 0.4)，hover 行 rgba(255, 238, 181, 0.2)。不要生成导航壳子。"

**表单页**：
> "生成一个新增机构表单页。页面头：标题'新增机构'（独立页面，无面包屑、无返回按钮）。表单 Card 居中（Col span={16}），垂直排列表单字段，用 Divider 分隔'基础信息'和'联系方式'两个区块。表单标签颜色 #262626，输入框 focus 显示金色边框 #FCDE8B + 金色光圈。底部操作区：左'取消'次按钮，右'提交'主按钮，间距 8px。不要生成面包屑、返回按钮和侧边导航。"

### Iteration Guide
1. 金色渐变 = 行动邀请，不是装饰——只在主按钮、选中态、进度条出现
2. 主按钮文字永远是深金色 #B06B04，不是白色——这是品牌基因
3. 三层字重体系：400（阅读）、500（数值）、600（标题）——不用 700
4. 阴影用深蓝调 rgba(16, 43, 80, 0.06)——与金色形成冷暖平衡
5. 所有颜色必须引用 theme-variables.css 变量——禁止硬编码 HEX
6. 间距只有三档节奏：16px（区块）、24px（容器）、12px（元素）
7. AI 只生成页面内容区，导航壳子由项目模板统一拼接

## 11. Integration

### Three-Layer Architecture
```
theme-variables.css + theme-variables-ext.css  →  Antd ConfigProvider token  →  theme-override.css + oula-patterns.css
(CSS 变量真相源)                                    (Antd 主题配置)                (渐变/特殊状态 CSS 覆盖 + 审美层)
```

1. **Token 层**：`theme-variables.css` + `theme-variables-ext.css` — CSS 变量真相源，自定义组件从此取值
2. **Theme 层**：Antd ConfigProvider token — 控制 Antd 组件默认值
3. **CSS 层**：`theme-override.css` + `oula-patterns.css` — Antd Token 无法覆盖的样式（渐变色、特殊交互状态、审美组件）

### Offline HTML 引入方式
```html
<!-- 变量层 -->
<link rel="stylesheet" href="./vendor/theme-variables.css">
<link rel="stylesheet" href="./vendor/theme-variables-ext.css">
<!-- Antd 主题覆盖 -->
<link rel="stylesheet" href="./vendor/theme-override.css">
<link rel="stylesheet" href="./vendor/theme-global.css">
<link rel="stylesheet" href="./vendor/theme-page-styles.css">
<!-- 审美层 -->
<link rel="stylesheet" href="./vendor/oula-patterns.css">
```

### Key Rules
- 修改 Token 值只改 `theme-variables-ext.css`（oula 扩展），`theme-variables.css` 为 @nfjj 自动生成件
- `oula-patterns.css` 中使用 `var(--xxx)` 引用 Token，不要硬编码
- Token 变更后必须同步更新 echarts-demo.html 验证页
