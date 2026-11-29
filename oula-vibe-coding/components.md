# 组件写法参考

> 按需查阅。生成/修改页面时遇到具体组件写法问题再来看。


## 组件文案

所有页面默认使用简体中文（`zh-CN`）。使用 Ant Design 的 `zh_CN` 与 Day.js 的 `zh-cn`，不得依赖浏览器语言或在离线页面引用 CDN。页面预加载 `vendor/dayjs-zh-cn.js` 与 `vendor/antd-zh-cn.js`，并用 `locale={oulaLocale}` 包裹应用。日期、时间、分页、筛选、下拉空态、弹窗及气泡确认的可见操作文案、状态和占位符均使用中文。业务下拉用 Ant Design Select / Cascader / Dropdown，避免原生选择框出现系统色。

## 全局解构

```jsx
const { 
  Button, Space, Input, InputNumber, Card, Table, Tag, Tabs, Modal, 
  Form, Select, Switch, Radio, Checkbox, Alert, Pagination, 
  Breadcrumb, Drawer, Descriptions, Statistic, Row, Col,
  Progress, Steps, Empty, Divider, Badge, Avatar,
  Tooltip, Popconfirm, Popover, Collapse, Spin, Result, Timeline,
  Typography, Segmented, Slider, Rate, Upload, Menu, Dropdown,
  Tree, TreeSelect, Cascader, AutoComplete, TimePicker, DatePicker,
  List, Skeleton, message
} = antd;
const {
  SearchOutlined, PlusOutlined, DeleteOutlined, EditOutlined,
  UserOutlined, StarOutlined, BellOutlined, HomeOutlined,
  SettingOutlined, AppstoreOutlined, MailOutlined,
  CheckCircleOutlined, CloseCircleOutlined, ExclamationCircleOutlined,
  UploadOutlined, ArrowUpOutlined, ArrowDownOutlined, DownOutlined,
  ClockCircleOutlined, FolderOutlined, FileOutlined, InboxOutlined,
  CheckOutlined, CloseOutlined, RightOutlined, EyeOutlined,
  PieChartOutlined, RiseOutlined, DownloadOutlined
} = icons;
```

> **图标**：从 `icons` 全局对象解构（`const { SearchOutlined } = icons;`）。

## 按钮

金色实心主按钮默认、悬停和按下均无描边，文字使用 `var(--color-primary-8)`。

```jsx
{/* 五种类型 */}
<Button type="primary">主按钮</Button>      {/* 金色渐变，文字深金色 */}
<Button>次按钮</Button>                       {/* 白底灰边 */}
<Button type="dashed">虚线按钮</Button>       {/* 虚线边框 */}
<Button type="text">文本按钮</Button>
<Button type="link">链接按钮</Button>

{/* 带图标 */}
<Button type="primary" icon={<PlusOutlined />}>新建</Button>
<Button icon={<SearchOutlined />}>搜索</Button>
<Button danger icon={<DeleteOutlined />}>删除</Button>

{/* 危险态 */}
<Button type="primary" danger>Danger Primary</Button>
<Button danger>Default Danger</Button>

{/* 加载 & 禁用 */}
<Button type="primary" loading>加载中</Button>
<Button type="primary" disabled>禁用</Button>

{/* 三种尺寸 */}
<Button size="large" type="primary">Large</Button>
<Button type="primary">Default</Button>      {/* 主操作用默认 32px */}
<Button size="small" type="primary">Small</Button>  {/* 仅行内/辅助用 */}
```

## 表格

```jsx
<Table columns={columns} dataSource={data} 
  loading={loading}
  scroll={{ x: 1200 }}
  rowKey="id"
  locale={{ emptyText: <Empty description="暂无数据" /> }}
/>

// hover 行自动金色浅底，表头 #fafafa，选中行金色浅底
```

## 标签

### 线框型（默认优先）

```jsx
{/* 9色线框型：透明背景+彩色边框+彩色文字 */}
<Tag>灰色（默认）</Tag>
<Tag color="success">绿色</Tag>
<Tag color="error">红色</Tag>
<Tag color="gold">黄色</Tag>      {/* 金色用 gold 色板，非 primary */}
<Tag color="processing">蓝色</Tag>
<Tag color="warning">橙色</Tag>
<Tag color="cyan">青色</Tag>
<Tag color="magenta">洋红</Tag>
<Tag color="purple">紫色</Tag>

{/* 带图标 */}
<Tag icon={<CheckCircleOutlined />} color="success">已完成</Tag>

{/* 可关闭 */}
<Tag closable>灰色可关闭</Tag>
<Tag color="success" closable>绿色可关闭</Tag>
```

### 填色型

```jsx
{/* 彩色浅底+无边框+彩色文字，添加 tag-filled 类 */}
<Tag className="tag-filled" color="success">运行中</Tag>
<Tag className="tag-filled" color="error">已停用</Tag>
<Tag className="tag-filled" color="gold">待审核</Tag>
```

### 可点击标签

```jsx
{/* 线框可点击 */}
<Tag className="tag-clickable">默认<RightOutlined /></Tag>
<Tag className="tag-clickable" color="error">错误<RightOutlined /></Tag>

{/* 填色可点击 */}
<Tag className="tag-clickable tag-filled">默认<RightOutlined /></Tag>
<Tag className="tag-clickable tag-filled" color="success">成功<RightOutlined /></Tag>
```

> **箭头用 `<RightOutlined />`，不用文字 `→`**。
> **Tag 类名陷阱**：`color="green"` → `ant-tag-green`（非 `ant-tag-success`）。
> **只有可点击标签有 hover 交互**，普通标签纯展示。

## 提示框

```jsx
<Alert message="信息提示" type="info" showIcon />
<Alert message="操作成功" description="提交完成" type="success" showIcon closable />
<Alert message="注意事项" type="warning" showIcon />
<Alert message="操作失败" description="网络超时" type="error" showIcon />
```

## 开关

```jsx
<Switch defaultChecked />                     {/* 开=渐变金，关=Black-25% */}
<Switch />
<Switch defaultChecked disabled />
<Switch defaultChecked checkedChildren={<CheckOutlined />} unCheckedChildren={<CloseOutlined />} />
<Switch defaultChecked size="small" />         {/* 小尺寸 28×16px */}
<Switch loading defaultChecked />
<Switch defaultChecked checkedChildren="开" unCheckedChildren="关" />
```

## 步骤条

```jsx
<Steps current={1} items={[
  { title: '填写信息', description: '基本信息' },
  { title: '核对确认' },
  { title: '完成', description: '提交完成' }
]} />
<Steps direction="vertical" current={1} items={[...]} />
<Steps size="small" current={1} items={[...]} />
```

## 页签

```jsx
{/* 线型 · 三种尺寸 */}
<Tabs size="large" items={[{ key: '1', label: '产品概览' }]} />   {/* 48px */}
<Tabs items={[{ key: '1', label: '色彩' }]} />                    {/* 40px */}
<Tabs size="small" items={[{ key: '1', label: '分类' }]} />      {/* 32px */}

{/* 卡片型 */}
<Tabs type="card" items={[{ key: '1', label: '工作台' }]} />

{/* 带图标 */}
<Tabs items={[{ key: '1', label: <><SettingOutlined /> 设置</> }]} />

{/* 带角标（inline 平铺式） */}
<Tabs items={[{ key: '1', label: <Badge count={22} size="small"><span style={{paddingRight:8}}>待处理</span></Badge> }]} />

{/* 禁用项 */}
<Tabs items={[{ key: '1', label: '可用' }, { key: '2', label: '禁用', disabled: true }]} />
```

## 分页

```jsx
<Pagination defaultCurrent={2} total={85} showSizeChanger showQuickJumper showTotal={t => `共 ${t} 条`} />
<Pagination simple defaultCurrent={1} total={50} />
<Pagination size="small" defaultCurrent={1} total={50} />
```

## 菜单 / 面包屑 / 下拉

```jsx
{/* 水平菜单 */}
<Menu mode="horizontal" defaultSelectedKeys={['1']} items={[
  { key: '1', icon: <HomeOutlined />, label: '首页' },
  { key: '2', icon: <AppstoreOutlined />, label: '组件库', children: [{ key: '2-1', label: '按钮' }] }
]} />

{/* 面包屑 */}
<Breadcrumb items={[{ title: <><HomeOutlined /> 首页</> }, { title: '组件库' }]} />

{/* 下拉菜单 */}
<Dropdown menu={{ items: [
  { key: '1', label: '操作一' }, { key: '2', label: '操作二' },
  { type: 'divider' }, { key: '3', label: '危险', danger: true }
]}}>
  <Button>菜单 <DownOutlined /></Button>
</Dropdown>
```

## 分段 / 输入 / 选择 / 日期

```jsx
<Segmented options={['日', '周', '月']} />

<Input placeholder="基础输入框" />
<Input prefix={<UserOutlined />} placeholder="带前缀" />
<Input.Search placeholder="搜索" enterButton="搜索" />
<Input.Password placeholder="密码" />
<Input.TextArea rows={3} placeholder="文本域" />

<Select style={{width:'100%'}} placeholder="单选" options={[{value:'a',label:'A'}]} />
<Select style={{width:'100%'}} mode="multiple" placeholder="多选" options={[...]} />

<DatePicker style={{width:'100%'}} placeholder="选择日期" />
<DatePicker.RangePicker style={{width:'100%'}} />
<TimePicker style={{width:'100%'}} placeholder="选择时间" />

<InputNumber defaultValue={3} min={1} max={10} />
```

## 复选 / 单选 / 滑块 / 评分

```jsx
<Checkbox.Group defaultValue={['a']} options={[{label:'A',value:'a'},{label:'B',value:'b'}]} />
<Checkbox indeterminate>全选</Checkbox>

<Radio.Group defaultValue="a">
  <Radio value="a">A</Radio><Radio value="b">B</Radio>
</Radio.Group>
<Radio.Group defaultValue="a" optionType="button" buttonStyle="solid" options={['设计','开发','测试']} />

<Slider defaultValue={37} />
<Slider range defaultValue={[20, 50]} />

<Rate defaultValue={3} />
<Rate allowHalf defaultValue={2.5} />
```

## 上传 / 徽标 / 描述 / 统计

```jsx
<Upload action="" listType="picture"><Button icon={<UploadOutlined />}>点击上传</Button></Upload>
<Upload.Dragger action="" style={{maxWidth:400}}>
  <p><InboxOutlined style={{fontSize:36,color:'var(--color-primary-6)'}} /></p>
  <p style={{fontSize:14}}>点击或拖拽文件到此区域上传</p>
</Upload.Dragger>

<Badge count={5}><Avatar shape="square" icon={<UserOutlined />} /></Badge>
<Badge dot><BellOutlined style={{fontSize:20}} /></Badge>
<Badge status="success" text="成功" />

<Descriptions bordered size="small" column={3}>
  <Descriptions.Item label="项目">欧拉设计系统</Descriptions.Item>
  <Descriptions.Item label="状态"><Badge status="processing" text="开发中" /></Descriptions.Item>
</Descriptions>

<Row gutter={24}>
  <Col span={6}><Statistic title="活跃用户" value={112893} /></Col>
  <Col span={6}><Statistic title="增长率" value={11.28} precision={2} suffix="%" prefix={<ArrowUpOutlined />} valueStyle={{color:'var(--color-rise)'}} /></Col>
</Row>
```

## 进度条

```jsx
<Progress percent={75} status="active" />     {/* 金色渐变（CSS层自动注入）*/}
<Progress percent={50} status="exception" />   {/* 红色 */}
<Progress percent={100} />                      {/* 绿色 */}
<Progress type="circle" percent={75} size={72} />
<Progress type="dashboard" percent={75} size={72} />

{/* 手动指定颜色（如表格内占比图） */}
<Progress percent={v} size="small" showInfo={false}
  strokeColor={{from:'#F9DF9C',to:'#EBC07B'}} />
```

## 弹窗 / 抽屉 / 确认 / 空态 / 结果

```jsx
<Modal title="标题" open={visible} onOk={() => setVisible(false)} onCancel={() => setVisible(false)}>
  <Input placeholder="弹窗内输入框" style={{marginTop:8}} />
</Modal>

<Drawer title="标题" open={visible} onClose={() => setVisible(false)} width={400}>
  <Input placeholder="姓名" />
</Drawer>

<Popconfirm title="确认删除？" description="不可撤销" okText="确定删除" cancelText="取消" okButtonProps={{danger:true}}>
  <Button danger>删除记录</Button>
</Popconfirm>

<Empty description="暂无数据" />

<Result status="success" title="提交成功" subTitle="订单已提交"
  extra={[<Button type="primary" key="home">返回首页</Button>]} />
```

## 加载 / 时间线 / 折叠 / 树 / 表单 / 卡片

```jsx
<Spin size="small" /><Spin /><Spin size="large" />
<Skeleton active avatar paragraph={{rows:3}} />

<Timeline items={[
  {children:'创建设计稿',color:'#d68e10'},
  {children:'开发组件库',color:'#00b99a'},
  {children:'发布 v4.0',icon:<ClockCircleOutlined />,color:'#f54940'}
]} />

<Collapse defaultActiveKey={['1']} items={[{key:'1',label:'设计原则',children:<p>一致性</p>}]} />

<Tree defaultExpandAll showIcon treeData={[{title:'设计系统',key:'0',icon:<FolderOutlined />,children:[{title:'Button',key:'0-0'}]}]} />

<Form layout="inline">
  <Form.Item label="关键词" name="keyword"><Input placeholder="搜索" /></Form.Item>
  <Form.Item><Button type="primary">查询</Button></Form.Item>
</Form>

<Card title="标题">内容</Card>

<Divider /><Divider dashed /><Divider orientation="left">左对齐标题</Divider>
<Space wrap><Button>默认</Button><Button>默认</Button></Space>
<Space size={12} direction="vertical" style={{width:'100%'}}>
  <Card>区块1</Card><Card>区块2</Card>
</Space>
```

---

## 欧拉特有组件

### stat-card 统计卡片

```jsx
{/* 等大尺寸 + 色块装饰 + 图标底色，数值默认黑色 */}
<Row gutter={[12, 12]}>
  <Col span={6}>
    <Card className="stat-card--primary">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <div className="stat-card__icon stat-card__icon--primary"><UserOutlined style={{fontSize:20}} /></div>
        <Statistic title="总用户" value={useCountUp(1234)} />
      </div>
    </Card>
  </Col>
  <Col span={6}>
    <Card className="stat-card--success">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <div className="stat-card__icon stat-card__icon--success"><RiseOutlined style={{fontSize:20}} /></div>
        <Statistic title="今日新增" value={useCountUp(56)} />
      </div>
    </Card>
  </Col>
  <Col span={6}>
    <Card className="stat-card--blue">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <div className="stat-card__icon stat-card__icon--blue"><EyeOutlined style={{fontSize:20}} /></div>
        <Statistic title="访问量" value={useCountUp(789)} />
      </div>
    </Card>
  </Col>
  <Col span={6}>
    <Card className="stat-card--rise">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <div className="stat-card__icon stat-card__icon--rise"><PieChartOutlined style={{fontSize:20}} /></div>
        <Statistic title="转化率" value={useCountUp(12)} suffix="%" />
      </div>
    </Card>
  </Col>
</Row>
```

### range-tabs 时间范围页签

```jsx
function RangeTabs({ options, defaultValue }) {
  const [active, setActive] = React.useState(defaultValue || options[0]);
  return (
    <div className="range-tabs">
      {options.map(opt => (
        <div key={opt}
          className={'range-tab' + (active === opt ? ' range-tab-active' : '')}
          onClick={() => setActive(opt)}
        >{opt}</div>
      ))}
    </div>
  );
}

// 使用
<RangeTabs options={['月', '季度', '半年', 'YTD', '年', '所有']} defaultValue="YTD" />
```

**设计规范**：未选中 #F5F5F5 灰底，选中 gradient-4 金色渐变 + primary-8 文字，18px 高，12px 字号。

### button-tabs 按钮页签

```jsx
function ButtonTabs({ options, defaultValue, size = 'small', tooltips }) {
  const [active, setActive] = React.useState(defaultValue || options[0]?.value || options[0]);
  const getSizeClass = () => size === 'large' ? ' button-tabs-lg' : '';
  const getLabel = (opt) => typeof opt === 'object' ? opt.label : opt;
  const getValue = (opt) => typeof opt === 'object' ? opt.value : opt;
  return (
    <div className={'button-tabs' + getSizeClass()}>
      {options.map(opt => {
        const val = getValue(opt);
        const label = getLabel(opt);
        const isActive = active === val;
        const tip = tooltips?.[val];
        return (
          <Tooltip key={val} title={tip}>
            <div
              className={'button-tab' + (isActive ? ' button-tab-active' : '')}
              onClick={() => !opt.disabled && setActive(val)}
            >
              {label}
              {tip && <InfoCircleOutlined className="button-tab-icon" />}
            </div>
          </Tooltip>
        );
      })}
    </div>
  );
}

// 使用
<ButtonTabs options={['全部', '极高', '高', '中', '低']} defaultValue="全部" />
<ButtonTabs
  options={[{label:'选中',value:'a'},{label:'默认',value:'b'},{label:'禁用',value:'c',disabled:true}]}
  tooltips={{a:'解释说明'}}
  size="large"
/>
```

**设计规范**：未选中 #F5F5F5 灰底胶囊形（border-radius:100px），选中 gradient-4 + primary-7 文字。小 24px/12px，大 32px/14px。

### oula-card-enter 入场动画

```jsx
{/* 卡片阶梯延迟入场 */}
<Space direction="vertical" size={12} style={{width:'100%'}}>
  <Card className="oula-card-enter" style={{animationDelay:'0ms'}}>区块1</Card>
  <Card className="oula-card-enter" style={{animationDelay:'80ms'}}>区块2</Card>
  <Card className="oula-card-enter" style={{animationDelay:'160ms'}}>区块3</Card>
</Space>
```

### clickable-card 可点击卡片

```jsx
{/* 仅可点击卡片（有 onClick / 跳转）才有 hover 上浮 */}
<Card className="clickable-card" onClick={() => navigate('/detail')}>
  可点击内容
</Card>

{/* CSS（oula-patterns.css 已定义） */}
.clickable-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-card-hover); }
.clickable-card:active { transform: translateY(0); transition-duration: 0.1s; }

{/* ⚠️ stat-card / 纯展示 Card / 表格 Card 绝对不加 .clickable-card */}
```

### Empty 空状态自定义 SVG

```jsx
{/* 场景对应 SVG */}
<Empty
  image={<img src="./vendor/empty-svg/search.svg" style={{width:108,height:108}} />}
  description="搜索结果为空"
/>

{/* 可用 SVG：search / data / network / roadshow / favorites / permission / notification / comments / contacts */}
```
