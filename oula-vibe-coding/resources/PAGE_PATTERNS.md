# 欧拉设计系统 — 页面模式库

> 中后台页面的可复用模式（Dashboard / 列表 / 表单 / 详情）
> 适用于 React + Ant Design 5.x 的管理后台/工作台类应用
> **注意：本规范只定义核心内容区块，导航壳子由项目统一拼接**

---

## 一、适用范围

### 本规范包含
- 页面内容区布局模式
- 信息层级规范
- 卡片使用模式
- 表单/表格布局
- 留白节奏
- 按钮在页面中的使用
- 4 种典型页面模式速查

### 本规范不包含（项目统一处理）
- ❌ 面包屑（Breadcrumb）
- ❌ 顶部导航（TopNav）
- ❌ 侧边导航（SideNav）
- ❌ 页签栏（TabsBar）
- ❌ 整体 Layout 壳子

**原因：** 这些是项目级基础设施，AI 生成页面时只需关注核心内容区，导航壳子由路由模板自动包裹。

---

## 二、页面容器

### 标准页面容器
```jsx
<div className="page-container">
  {/* 页面内容 */}
</div>
```

```css
.page-container {
  min-height: 100vh;
  background: var(--color-bg-page);
  padding: 12px 20px;
  display: flex;
  flex-direction: column;
  gap: var(--space-base); /* 16px */
  max-width: 1400px;
  margin: 0 auto;
}
```

**说明：** 实际项目中页面会被 `<AppLayout>` 包裹，页面容器控制内容宽度和间距。padding 用 `12px 20px`（紧凑），不要 `24px`。

---

## 三、页面结构模板

### 标准页面结构（从上到下）

```jsx
<div className="page-container">
  {/* 1. 页面头部 */}
  <div className="page-header">
    <div className="page-header__left">
      <Title level={3}>页面标题</Title>
      <Paragraph>页面描述文案</Paragraph>
    </div>
    <Space>
      <Button>次级操作</Button>
      <Button type="primary">主操作</Button>
    </Space>
  </div>

  {/* 2. 内容区块 — 使用 Card 包裹 */}
  <Row gutter={[12, 12]}>
    <Col span={24}>
      <Card title="区块标题">...</Card>
    </Col>
  </Row>
</div>
```

**页面头部规范：**
- 布局：flex, space-between, **align-items: center**
- 标题：Typography.Title level={3}，20px，`var(--color-text-strong)`
- 描述：Typography.Paragraph，14px，`var(--color-text)`，max-width: 680px
- 操作按钮区：放在右侧，主按钮在右
- **清除标题默认 margin-top**：Antd Title 默认有 `margin-top`，必须覆盖为 `0`
- 上下间距：**`padding: 0`**（不要额外 padding，由 page-container 控制）

---

## 四、信息层级规范

### 页面内信息层级（从上到下，从大到小）

| 层级 | 元素 | 样式 | Token |
|------|------|------|-------|
| L1 | 页面标题 | 20px, font-weight: 600 | `--color-text-strong` |
| L2 | 页面描述 | 14px, regular | `--color-text` |
| L3 | 卡片标题 | 16px, font-weight: 600 | `--color-text-strong` |
| L4 | 卡片内标题/标签 | 14px, font-weight: 500 | `--color-text-strong` |
| L5 | 正文内容 | 14px, regular | `--color-text` |
| L6 | 辅助说明/提示 | 12px, regular | `--color-text-muted` |

### 标题颜色使用规则
- **所有标题**（页面标题、卡片标题、表单标签）统一使用 `--color-text-strong` (#262626)
- **正文**使用 `--color-text` (#595959)
- **辅助/提示/placeholder**使用 `--color-text-muted` (#8C8C8C)
- 禁止用色阶深浅区分标题层级，统一用字号和字重

---

## 五、卡片（Card）使用模式

### 标准卡片样式
```css
.demo-card {
  border: 1px solid var(--color-border-soft);
  box-shadow: var(--shadow-card);
}
```

**卡片头（Card Head）：**
- 最小高度：50px
- 内边距：`0 var(--space-xl)` (24px)
- 背景：`var(--color-bg-card)`
- 底部边框：1px solid `var(--color-border-soft)`
- 标题样式：16px, font-weight: 600, color: `var(--color-text-strong)`
- 标题垂直居中：padding: 14px 0

**卡片体（Card Body）：**
- 内边距：`var(--space-xl)` (24px)

### 卡片使用场景
| 场景 | 做法 |
|------|------|
| 独立功能区块 | 一个 Card 包裹一个完整功能 |
| 统计指标 | Card 内放 Statistic 组件 |
| 筛选条件 | Card 内放 Form(layout="inline") |
| 数据表格 | Card 内放 Table |
| 并列信息 | 多个 Card 用 Row/Col 并排 |

### 卡片间距
- 卡片间 gutter：`[12, 12]`（Row gutter）
- 卡片与页面头间距：`var(--space-md)` (12px)

---

## 六、按钮在页面中的使用

### 页面级按钮 vs 组件级按钮

**页面操作按钮**（页面头部右侧）：
- 主操作：渐变金色背景 + 深金色文字（`--btn-page-primary-*` 系列）
- 次级操作：白底 + 灰色边框 + 深色文字
- 尺寸：高度 32px，padding 左右 18px
- 最小宽度：68px

**组件内按钮**（卡片内、表单内）：
- 直接使用 Antd Button，主题已通过三层架构注入
- type="primary" 自动为金色渐变
- type="default" 自动为次级样式

### 按钮组合规则
- 页面头部：左（次级）右（主），间距 12px
- 表单底部：左（取消/重置）右（提交/查询），间距 8px
- 表格行内：文字按钮或图标按钮，间距 8px

---

## 七、表单与筛选区

### 筛选区模式（Card 包裹 Inline Form）
```jsx
<Card title="筛选条件">
  <Form layout="inline">
    <Form.Item label="关键词">
      <Input.Search style={{ width: 280 }} />
    </Form.Item>
    <Form.Item label="下拉选择">
      <Select style={{ width: 180 }} />
    </Form.Item>
    <Form.Item label="数值">
      <InputNumber style={{ width: 140 }} />
    </Form.Item>
    <Form.Item>
      <Button type="primary">查询</Button>
    </Form.Item>
  </Form>
</Card>
```

**规范：**
- 表单标签颜色：`--color-text-strong`
- 输入框宽度（紧凑尺寸，确保一行放下）：搜索 **220px** / 下拉 **150px** / 状态 **140px** / 日期 **200px**
- 查询按钮使用主按钮（金色渐变）
- Form 的 row-gap：`var(--space-md)` (12px，防止换行时贴在一起)
- Form.Item 的 margin-bottom：0（inline 模式下）

---

## 八、表格（Table）使用模式

### 标准表格样式
- 表头背景：#FAFAFA（已由 antdTheme 注入）
- 表头文字：`--color-text-strong`, font-weight: 600
- 边框颜色：`--color-border-soft` (#F0F0F0)
- 选中行背景：rgba(255, 250, 230, 0.4)（金色浅底，已由 override 注入）
- hover 行背景：rgba(255, 238, 181, 0.2)（金色更浅，已由 override 注入）

### 表格使用场景
| 场景 | 做法 |
|------|------|
| 简单列表 | Card 内直接放 Table |
| 带筛选的列表 | 筛选 Card + 表格 Card（上下排列） |
| 主从结构 | 左（表格 16col）+ 右（详情卡 8col） |
| 操作列 | 行内文字按钮或图标按钮 |

### 表格行内标签
- 状态标签使用 Antd Tag，颜色映射业务语义
- 标签圆角：4px（不是胶囊形，与独立 Tag 组件区分）
- 标签无外边距：`margin-inline-end: 0`

---

## 九、统计指标（Statistic）模式

### 统计卡片
```jsx
// ✅ 正确：用 stat-card--* 色块装饰 + stat-card__icon--* 彩色图标底色，数值保持默认黑色
<Row gutter={[12, 12]}>
  <Col span={6}>
    <Card className="stat-card--primary">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div className="stat-card__icon stat-card__icon--primary">
          <UserOutlined style={{ fontSize: 20 }} />
        </div>
        <Statistic title="总用户" value={1234} />
      </div>
    </Card>
  </Col>
  <Col span={6}><Card className="stat-card--success">...</Card></Col>
  <Col span={6}><Card className="stat-card--blue">...</Card></Col>
  <Col span={6}><Card className="stat-card--rise">...</Card></Col>
</Row>
```

**样式规范：**
- 统计数值：24px, font-weight: 500，**默认黑色，不上金色/不上彩色**
- 最小高度：70px（保持卡片高度一致）
- 装饰色块用法：
  - `stat-card--primary` / `--success` / `--blue` / `--rise` → 卡片左侧 3px 色边装饰
  - `stat-card__icon--primary` / `--success` / `--blue` / `--rise` → 图标圆形彩色背景底色
  - **数值文字本身不跟随上色**，只通过卡片色边和图标底色做视觉区分

```jsx
// ❌ 错误：给数值加 valueStyle 上色
<Statistic title="总用户" value={1234} valueStyle={{ color: '#D68E10' }} />

// ❌ 错误：前缀图标与数值同色
<Statistic title="总用户" value={1234} prefix={<Icon style={{ color: '#D68E10' }} />} />
```

### 统计卡片布局
- 通常 3 个并排（Col span={8}）或 4 个并排（Col span={6}）
- 使用 Row gutter={[12, 12]}
- 放在页面头部下方，作为数据概览区

---

## 十、留白与间距节奏

### 页面级间距
| 元素 | 间距 |
|------|------|
| 页面头到内容区 | `--space-md` (12px) |
| 内容区块之间（上下） | `--space-md` (12px，Space size={12}) |
| 内容区块之间（左右） | `--space-md` (12px，Row gutter=[12,12]) |
| 卡片内元素之间 | `--space-md` (12px，Space size={12}) |

### 内容区内边距
| 元素 | 内边距 |
|------|--------|
| 页面内容区 | `--space-xl` (24px) |
| 卡片体 | `--space-xl` (24px) |
| 卡片头左右 | `--space-xl` (24px) |
| 表单 Item 之间 | `--space-md` (12px，row-gap) |

### 间距原则
- **12px 是卡片节奏**：卡片之间上下、左右统一用 12px（`--space-md`，Space `size={12}`，Row `gutter={[12,12]}`）
- **24px 是容器内边距**：页面、卡片体用 24px
- **8px 是紧密间距**：按钮组、图标按钮之间
- **4px 是微间距**：图标与文字之间

### ⛔ Space 组件间距铁律
1. **卡片间距必须用 `size={12}` 数字形式**，绝不能用 `size="large"`（仅16px）或 `size="middle"`（仅8px）
2. **绝不能加 `display: 'block'`**，否则覆盖 Space 的 `inline-flex` 导致 `gap` 失效（间距归零）
3. **正确写法**：`<Space direction="vertical" size={12} style={{ width: '100%' }}>`
4. **Row gutter**：`<Row gutter={[12, 12]}>`

---

## 十一、阴影与层次感

### 阴影使用
| 元素 | 阴影 Token |
|------|-----------|
| 卡片 | `--shadow-card`（深蓝调微阴影） |
| 下拉菜单/浮层 | `--shadow-medium` |
| 模态框 | `--shadow-heavy` |
| 按钮 hover | 无阴影或轻微提升 |

### 层次原则
- 卡片用微阴影制造轻微浮起感
- 阴影颜色用深蓝（rgba(16, 43, 80, 0.06)）而非纯黑，更贴合品牌
- 避免多层阴影叠加，保持界面清爽

---

## 十二、同一行卡片等高与边缘对齐

当同一 Row 内放多个 Card（如 Dashboard 的表格+侧边信息、详情页的业绩表现+持仓），必须保证两边卡片高度一致，且边缘与容器对齐。

### 等高布局工具类

```css
/* 同一行卡片高度对齐，内容溢出时内部滚动 */
.row-align-stretch {
  display: flex !important;
  flex-wrap: wrap;
}

.row-align-stretch > .ant-col {
  display: flex;
}

.row-align-stretch .ant-card {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.row-align-stretch .ant-card-body {
  flex: 1 1 auto;
  overflow: auto;
}
```

### 边缘对齐工具类

Antd Row gutter 默认会在每列两侧加 padding，导致第一列左边和最后一列右边有多余间距：

```css
/* 去除 Row 两侧边缘的 gutter padding，仅在列之间保留间距 */
.row-no-edge-gutter {
  margin-left: 0 !important;
  margin-right: 0 !important;
}

.row-no-edge-gutter > .ant-col:first-child {
  padding-left: 0 !important;
}

.row-no-edge-gutter > .ant-col:last-child {
  padding-right: 0 !important;
}
```

### 使用方式

```jsx
<Row gutter={[12, 12]} className="row-align-stretch row-no-edge-gutter">
  <Col span={12}>
    <Card title="左侧卡片">...</Card>
  </Col>
  <Col span={12}>
    <Card title="右侧卡片">...</Card>
  </Col>
</Row>
```

---

## 十三、典型页面模式速查

### 模式A：Dashboard 工作台
```
页面头（标题 + 描述 + 操作按钮）
├── Row: 3个统计卡片（Col span={8}）
├── Row: 筛选条件 Card（Col span={24}）
└── Row: 表格 Card（Col span={16}）+ 侧边信息 Card（Col span={8}）
```

**空状态场景：** 数据看板为空时使用 `EMPTY_ICONS.data` + "暂无数据"

### 模式B：列表页
```
页面头（标题 + 新建按钮）
├── Row: 筛选条件 Card
├── Row: 表格 Card（带分页）
└── 空状态：数据为空时使用 EMPTY_ICONS.data，搜索无结果使用 EMPTY_ICONS.search
```

**空状态场景：**
- 搜索结果为空 → `EMPTY_ICONS.search` + "未找到相关结果"
- 列表无数据 → `EMPTY_ICONS.data` + "暂无数据"
- 网络加载失败 → `EMPTY_ICONS.network` + "网络连接异常"

### 模式C：表单页
```
页面头（标题，独立页面 → 无面包屑、无返回按钮）
└── Row: 表单 Card（Col span={16} 居中或 Col span={12}）
    └── Form（非 inline，垂直排列）
        ├── 表单字段区块（用 Divider 分隔）
        └── 底部操作按钮（左取消右提交）
```

### 模式D：详情页
```
页面头（标题 + 编辑/删除按钮）
├── Row: 基础信息 Card（Col span={24}）
├── Row: 左（详情 Card）+ 右（关联信息 Card）
└── Row: 操作记录/日志 Card
```

---

## 十三、颜色在页面中的使用

### 背景色使用
| 场景 | Token |
|------|-------|
| 页面背景 | `--color-bg-page` (#FAFAFA) |
| 卡片背景 | `--color-bg-card` (#FFFFFF) |
| 表格表头 | `--color-bg-page` (#FAFAFA) |
| 选中/高亮 | 金色浅底 rgba(255, 250, 230, 0.4) |

### 文字色使用（重申）
- 所有标题：`--color-text-strong` (#262626)
- 所有正文：`--color-text` (#595959)
- 所有辅助：`--color-text-muted` (#8C8C8C)
- 禁止用透明度做层级区分

---

## 十四、Antd 组件在页面中的默认表现

由于三层架构已注入主题，以下组件**不需要额外写样式**：

| 组件 | 默认表现 |
|------|---------|
| Button type="primary" | 金色渐变背景 + 深金色文字 |
| Button type="default" | 白底灰边 + 深色文字 |
| Input focus | 金色边框 + 金色光圈 |
| Select focus | 金色边框 |
| Table 选中行 | 金色浅底 |
| Tabs 指示器 | 3px 金色 |
| Tag | 胶囊形，灰色默认 |
| Modal | 8px 圆角 |
| Card | 8px 圆角 |

**不要做的事：**
- 不要给 Antd 组件写内联 style 覆盖颜色
- 不要给按钮写自定义渐变（已由 override 覆盖）
- 不要修改输入框 focus 样式

---

## 十五、涨跌颜色语义（A股惯例）

| 场景 | 颜色 | Token 参考 |
|------|------|-----------|
| 上涨 / 正收益 | **红色** | `#F54940` (`--color-error-6`) |
| 下跌 / 负收益 | **绿色** | `#00B99A` (`--color-success-6`) |
| 持平 / 零 | 灰色 | `--color-text-muted` |

**注意：** 这是中国大陆金融市场的行业惯例（涨红跌绿），与欧美市场（涨绿跌红）相反。所有涉及收益率、涨跌幅、净值变化的数字必须遵循此规则。

```jsx
// ✅ 正确：涨红跌绿，使用语义 Token
<span style={{ color: v >= 0 ? "var(--color-rise)" : "var(--color-fall)" }}>
  {v >= 0 ? "+" : ""}{v.toFixed(2)}%
</span>

// ❌ 错误：涨绿跌红（欧美惯例，不适用于A股）
<span style={{ color: v >= 0 ? "#00B99A" : "#F54940" }}>
  {v >= 0 ? "+" : ""}{v.toFixed(2)}%
</span>

// ❌ 错误：硬编码颜色，未使用 Token
<span style={{ color: v >= 0 ? "#F54940" : "#00B99A" }}>
```

---

## 十六、正确 vs 错误示例

```jsx
// ✅ 正确：利用主题默认样式，只写布局
<Card title="产品列表">
  <Table columns={columns} dataSource={data} />
</Card>

// ❌ 错误：给 Antd 组件加不必要的样式覆盖
<Card style={{ borderRadius: 8, boxShadow: '...' }}>
  <Table style={{ borderColor: '#f0f0f0' }} />
</Card>
```

```css
/* ✅ 正确：页面样式只写布局和间距 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-base);
  padding: var(--space-base) 0 var(--space-sm);
}

/* ❌ 错误：重复定义 Antd 已覆盖的样式 */
.ant-btn-primary {
  background: linear-gradient(...); /* 已在 antd-overrides.css */
}
.ant-input:focus {
  border-color: #D68E10; /* 已在 antd-overrides.css */
}
```
