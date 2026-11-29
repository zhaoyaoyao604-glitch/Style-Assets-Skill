# UX 设计原则

> 从"合规"到"好用"的关键。所有原则需在生成页面时主动应用。

## 原则 1：信息层级

**页面任何结构必须有明确主次，不能平均用力。**

```jsx
{/* ❌ 错误：四个统计卡完全没差异 */}
<Row gutter={[12,12]}>
  <Col span={6}><Card><Statistic title="总用户" value={1234}/></Card></Col>
  <Col span={6}><Card><Statistic title="今日新增" value={56}/></Card></Col>
  <Col span={6}><Card><Statistic title="访问量" value={789}/></Card></Col>
  <Col span={6}><Card><Statistic title="转化率" value={12}/></Card></Col>
</Row>

{/* ✅ 正确：等大尺寸 + 色块 + 图标 + 数值默认黑 */}
{/* 见 components.md stat-card 示例 */}
```

**规则**：
- 1 个 H1、1 个 primary 按钮
- stat-card 等大 + `stat-card--*` 色块 + `stat-card__icon--*` 图标
- 数值默认黑色，不用 `valueStyle` 上色
- 列表/表单页必有 PageHeader（标题+描述+主操作）

## 原则 2：三态设计

**任何加载数据区域必须考虑 Loading / Empty / Error。**

```jsx
<Table loading={loading} dataSource={data} columns={columns}
  locale={{emptyText: <Empty description="暂无数据" />}} />

{loading ? <Spin spinning><div style={{minHeight:200}}/></Spin>
: error ? <Result status="error" title="加载失败" extra={<Button type="primary" onClick={retry}>重试</Button>}/>
: data.length===0 ? <Empty description="还没有数据"><Button type="primary">去创建</Button></Empty>
: <实际内容/>}
```

**规则**：表格/Card 用组件内建 loading；Empty 贴 CTA 按钮；Error 有重试入口；Skeleton 仅首屏用

## 原则 3：操作反馈

```jsx
const handleSubmit = async () => {
  setLoading(true);
  try { await api.save(form); message.success('保存成功'); }
  catch(e) { message.error(e.message || '保存失败'); }
  finally { setLoading(false); }
};

<Button type="primary" loading={loading} onClick={handleSubmit}>保存</Button>

<Popconfirm title="确认删除？" description="不可撤销" okText="确定删除" okButtonProps={{danger:true,loading}} onConfirm={handleDelete}>
  <Button danger size="small">删除</Button>
</Popconfirm>
```

**规则**：异步按钮必 loading；反馈类型看结果（success/error/warning）；危险操作 Popconfirm；表单 `validateTrigger={['onBlur']}`

## 原则 4：数据呈现

```jsx
<Statistic value={1234567.89} precision={2} />    {/* 自动千分位 */}
{value.toLocaleString('zh-CN')}
const renderValue = (v) => v ?? '-';             {/* 空值统一 */}
<Descriptions.Item label="备注">{remarks || '-'}</Descriptions.Item>

{/* 时间：相对 + Tooltip 绝对 */}
<Tooltip title={dayjs(time).format('YYYY-MM-DD HH:mm:ss')}>
  <span>{timeAgo(time)}</span>
</Tooltip>

{/* 长文本截断 */}
<Typography.Paragraph ellipsis={{rows:2,tooltip:fullText}}>{fullText}</Typography.Paragraph>

{/* 状态用 Tag */}
<Tag color="success">已完成</Tag>    {/* 不要 <span>已完成</span> */}
```

**规则**：金额千分位；空值 `-`；时间用 `timeAgo()` + Tooltip（模板内置，无需插件）；表格长文本 ellipsis；状态用 Tag；涨跌红绿

## 原则 5：可发现性

```jsx
{/* 列表页顶部 */}
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
  <Typography.Title level={2} style={{margin:0}}>用户列表</Typography.Title>
  <Space>
    <Button icon={<DownloadOutlined />}>导出</Button>
    <Button type="primary" icon={<PlusOutlined />}>新建</Button>
  </Space>
</div>

{/* 行操作：常用出头，剩余收起 */}
{title:'操作',width:180,render:(_,record)=>(
  <Space size="small">
    <Button type="link" size="small" onClick={()=>handleEdit(record)}>编辑</Button>
    <Button type="link" size="small" onClick={()=>handleView(record)}>详情</Button>
    <Dropdown menu={{items:[{key:'copy',label:'复制'},{type:'divider'},{key:'delete',label:'删除',danger:true}]}}>
      <Button type="link" size="small">更多 <DownOutlined /></Button>
    </Dropdown>
  </Space>
)}
```

**规则**：主操作靠右；行操作≤3个；危险操作 Dropdown 末尾+danger；全局搜索不藏在折叠里

## 原则 6：响应式与溢出

```jsx
<Table columns={columns} scroll={{x:1200}} />
<Form layout={window.innerWidth<768?'vertical':'horizontal'}>
<Row gutter={[16,16]}>
  <Col xs={24} sm={12} md={8} lg={6}><Card>...</Card></Col>
</Row>
```

**规则**：表格列超 1200 加 scroll；主键列 fixed:left、操作列 fixed:right；Row/Col 用响应式断点

## 原则 7：表单防误丢

```jsx
const [isDirty, setIsDirty] = useState(false);
const handleCancel = () => {
  if (isDirty) Modal.confirm({title:'修改未保存，确认离开？',onOk:()=>nav('/users')});
  else nav('/users');
};
```

**规则**：独立页面无面包屑无返回按钮；表单 dirty 提示 Modal.confirm；筛选参数入 URL

## 原则 8：交互五态

| 状态 | 要求 |
|---|---|
| default | 可点击，cursor:pointer |
| hover | 明确反馈 |
| active | 压下反馈 |
| focus | 金色 outline |
| disabled | not-allowed，opacity:0.4 |

```jsx
<div role="button" tabIndex={0} className="clickable-card"
  onClick={handleClick} onKeyDown={e=>e.key==='Enter'&&handleClick()}>
  内容
</div>
```

**规则**：Antd 组件不需手动加五态；自定义可点击元素必须补齐；禁用按钮加 Tooltip 说明原因

## 原则 9：空间节奏

```jsx
<div style={{padding:'var(--space-xl)'}}>         {/* 24px 页面边距 */}
  <Space direction="vertical" size={12} style={{width:'100%'}}>  {/* 12px 卡片间距 */}
    <Card>区块1</Card>
    <Card>区块2</Card>
  </Space>
</div>
```

**规则**：页面 24px、卡片间距 12px、元素间 16px、Card 用默认内边距、同一层间距一致、禁用 3/5/7px

## 原则 10：微交互

```css
.oula-card-enter { opacity:0; transform:translateY(8px); animation:cardEnter .3s ease-out forwards; }
.oula-card-enter:nth-child(2) { animation-delay:.05s; }
@keyframes cardEnter { to { opacity:1; transform:translateY(0); } }
```

**规则**：入场 opacity+translateY(8→0)；时长 200-300ms ease-out；每项递增 50ms；统计数字用 useCountUp；金色主按钮悬停切换金色渐变，无描边、无阴影、无位移；可点击 Card hover 微上浮 -2px；stat-card/表格 Card 不加 hover；尊重 `prefers-reduced-motion`

## 原则 11：反 AI 审美

| 反模式 | 替代方案 |
|---|---|
| 四个统计卡无差异 | stat-card 等大+色块+图标 |
| 全渐变背景 | 仅核心区域渐变 |
| 紫/蓝/靛主色 | 严格金色 Token |
| 数据完美整数 | 保留小数、有空值、有千分位 |
| 表格每列排序/筛选 | 仅高频列加 |
| 到处 box-shadow | 三层阴影体系 |
| Card 间无间距 | 12px 间距产生节奏 |
| 页面背景纯白 | `var(--color-bg-layout)` #F5F5F5 |

## 原则 12：布局完整性

```jsx
{/* ✅ 页面撑满视口 */}
<div style={{minHeight:'100vh',background:'var(--color-bg-layout)',padding:'var(--space-xl)'}}>
  <Space direction="vertical" size={12} style={{width:'100%'}}>
    <Card>内容1</Card><Card>内容2</Card>
  </Space>
</div>

{/* ✅ 同行卡片等高 */}
<Row gutter={[12,12]} style={{alignItems:'stretch'}}>
  <Col xs={24} lg={15} style={{display:'flex',flexDirection:'column'}}>
    <Card style={{flex:1}}>...</Card>
  </Col>
  <Col xs={24} lg={9} style={{display:'flex',flexDirection:'column'}}>
    <Card style={{flex:1}}>...</Card>
  </Col>
</Row>

{/* ✅ 底部操作栏 sticky */}
<div style={{position:'sticky',bottom:0,background:'#fff',borderTop:'1px solid var(--color-border)',padding:'var(--space-md) var(--space-lg)',zIndex:10}}>
  <Space><Button type="primary" loading={saving}>提交</Button><Button onClick={handleCancel}>取消</Button></Space>
</div>
```

**规则**：minHeight:100vh 撑满；同列 Card 用 Space 包裹统一宽度；左右用 Row gutter 对齐；表单按钮独立区；长表单底部 sticky；Card 内不多套 div；内嵌表格 Card body padding 四边 ≥ 8px
