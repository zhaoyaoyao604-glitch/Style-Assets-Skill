(() => {
  const { React, ReactDOM, antd, icons } = window;
  if (!React || !ReactDOM || !antd) return;

  window.dayjs.locale('zh-cn');
  const locale = window.oulaZhCN;
  const h = React.createElement;
  const { useState } = React;
  function renderDateCell(date, { type, originNode }) {
    if (type !== 'date' || !date.isSame(window.dayjs(), 'day')) return originNode;
    return React.cloneElement(originNode, null,
      h('span', { className: 'oula-date-number' }, originNode.props.children),
      h('span', { className: 'oula-date-today', 'aria-hidden': true }, '今')
    );
  }
  const {
    Button, Card, Cascader, Checkbox, Col, ConfigProvider, DatePicker,
    Divider, Dropdown, Empty, Input, InputNumber, Menu, Modal, Pagination,
    Radio, Rate, Row, Select, Slider, Space, Steps,
    Switch, Tabs, Tag, TimePicker, Tooltip, Upload, Alert,
    App, Badge, Popconfirm, Progress, Result, Segmented, Table,
    List,
    Avatar,
  } = antd;
  const styles = getComputedStyle(document.documentElement);
  const token = name => styles.getPropertyValue(name).trim();
  const theme = {
    token: {
      fontFamily: token('--oula-font-family'),
      colorPrimary: token('--color-primary-6'),
      colorInfo: token('--ant-color-info'),
      colorInfoBg: token('--ant-color-info-bg'),
      colorInfoBorder: token('--ant-color-info-border'),
      colorSuccessBg: token('--ant-color-success-bg'),
      colorWarningBg: token('--ant-color-warning-bg'),
      colorErrorBg: token('--ant-color-error-bg'),
      colorSuccess: token('--ant-color-success'),
      colorWarning: token('--ant-color-warning'),
      colorError: token('--ant-color-error'),
      colorText: token('--color-text-strong'),
      colorTextSecondary: token('--ant-color-text-secondary'),
      colorTextTertiary: token('--ant-color-text-tertiary'),
      colorBorder: token('--color-border'),
      borderRadius: parseInt(token('--radius-inner'), 10),
      controlHeight: 32
    },
    components: { Button: { primaryShadow: 'none' } }
  };

  const icon = name => icons?.[name] ? h(icons[name]) : null;
  const stack = (...children) => h(Space, { orientation: 'vertical', size: 12, className: 'oula-demo-stack' }, ...children);
  const line = (...children) => h(Space, { wrap: true, size: 12 }, ...children);
  const field = (label, child) => h('div', { className: 'oula-demo-field' },
    h('span', { className: 'oula-demo-caption' }, label), child
  );
  const options = labels => labels.map(label => ({ label, value: label }));
  const departmentNames = ['产品设计', '研发', '质量保障'];
  const departmentOptions = [...options(departmentNames), { label: '不可选部门', value: 'disabled', disabled: true }];
  const directory = [
    { label: '产品设计', members: ['设计同事 A', '设计同事 B'] },
    { label: '研发', members: ['研发同事 A', '研发同事 B'] },
    { label: '质量保障', members: ['测试同事 A'] }
  ];
  const menuItems = [
    { key: 'overview', label: '组件概览', icon: icon('AppstoreOutlined') },
    { key: 'assets', label: '组件分类', icon: icon('FolderOpenOutlined'), children: [
      { key: 'general', label: '通用组件' },
      { key: 'inputs', label: '数据输入' }
    ] }
  ];
  const stepItems = [{ title: '填写信息' }, { title: '确认内容' }, { title: '完成提交' }];
  const stepDetails = ['补充基本信息和联系方式', '核对填写内容和附件', '提交后可查看处理进度'];
  const describedSteps = stepItems.map((item, index) => ({ ...item, description: stepDetails[index] }));

  function ContactsDemo() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selected, setSelected] = useState([]);
    const [draft, setDraft] = useState([]);
    const term = query.trim();
    const matches = directory.map(group => ({
      label: group.label,
      members: group.members.filter(member => group.label.includes(term) || member.includes(term))
    })).filter(group => group.members.length);
    function openPicker() {
      setQuery('');
      setDraft(selected);
      setOpen(true);
    }
    return stack(
      line(
        h(Button, { icon: icon('TeamOutlined'), onClick: openPicker }, '选择联系人'),
        h('span', { 'aria-live': 'polite', className: 'oula-contact-selection-text' }, '已选 ' + selected.length + ' 人')
      ),
      selected.length > 0 && line(...selected.map(member => h(Tag, { key: member, className: 'oula-contact-selection-text' }, member))),
      h(Modal, {
        title: '选择联系人',
        open,
        getContainer: false,
        okText: '确认',
        cancelText: '取消',
        onOk: () => { setSelected(draft); setOpen(false); },
        onCancel: () => setOpen(false)
      }, stack(
        h(Input, { 'aria-label': '搜索联系人', placeholder: '搜索姓名或部门', prefix: icon('SearchOutlined'),
          value: query, allowClear: true, onChange: event => setQuery(event.target.value) }),
        matches.length ? stack(...matches.map(group => h('div', { key: group.label, className: 'oula-contact-group' },
            h('strong', null, group.label),
            line(...group.members.map(member => h(Checkbox, {
              key: member,
              checked: draft.includes(member),
              onChange: event => {
                const checked = event.target.checked;
                setDraft(current => checked ? [...current, member] : current.filter(value => value !== member));
              }
            }, member)))
        ))) : h(Empty, { image: 'vendor/empty-svg/contacts.svg', description: '没有找到联系人' })
      ))
    );
  }

  function StepPreview(props) {
    const [current, setCurrent] = useState(1);
    return h(Steps, { current, onChange: setCurrent, items: stepItems, ...props });
  }

  function TimeRangeDemo(props) {
    const [open, setOpen] = useState(false);
    return h(TimePicker.RangePicker, {
      format: 'HH:mm',
      placeholder: ['开始时间', '结束时间'],
      ...props,
      open,
      onFocus: () => setOpen(true),
      onOpenChange: setOpen
    });
  }

  function TimePickerPlayground() {
    const [size, setSize] = useState('middle');
    const [mode, setMode] = useState('single');
    const [format, setFormat] = useState('HH:mm:ss');
    const [status, setStatus] = useState('default');
    const controls = [
      ['尺寸', size, setSize, [['large', '大 40px'], ['middle', '中 36px'], ['small', '小 28px']]],
      ['类型', mode, setMode, [['single', '时间'], ['range', '时间范围']]],
      ['格式', format, setFormat, ['HH', 'HH:mm', 'HH:mm:ss'].map(value => [value, value])],
      ['状态', status, setStatus, [['default', '常规'], ['disabled', '禁用'], ['error', '异常']]]
    ];
    const pickerProps = {
      size,
      format,
      disabled: status === 'disabled',
      status: status === 'error' ? 'error' : undefined
    };
    return h('div', { className: 'oa2-demo oula-time-playground', 'data-size': size },
      h('div', { className: 'oa2-toolbar' }, ...controls.map(([label, current, change, items]) =>
        h('div', { key: label, className: 'oula-time-options', role: 'group', 'aria-label': label },
          h('span', { className: 'oa2-toolbar-label' }, label),
          ...items.map(([value, text]) => h('button', {
            key: value,
            type: 'button',
            className: 'oa2-chip' + (value === current ? ' is-active' : ''),
            'aria-pressed': value === current,
            onClick: () => change(value)
          }, text))
        )
      )),
      mode === 'range'
        ? h(TimeRangeDemo, pickerProps)
        : h(TimePicker, { ...pickerProps, 'aria-label': '单个时间', placeholder: '选择时间' }),
      status === 'error' && h('div', { className: 'oa2-error-text' }, '时间内容有误，请重新选择')
    );
  }

  function StepsDemo() {
    return stack(
      field('横向', h(StepPreview)),
      field('横向 · 带附加信息', h(StepPreview, { items: describedSteps })),
      field('横向 · 小尺寸', h(StepPreview, { size: 'small' })),
      h('div', { className: 'oula-demo-fields oula-vertical-step-examples' },
        field('纵向', h(StepPreview, { orientation: 'vertical' })),
        field('纵向 · 带附加信息', h(StepPreview, { orientation: 'vertical', items: describedSteps })),
        field('纵向 · 小尺寸', h(StepPreview, { orientation: 'vertical', size: 'small' }))
      )
    );
  }

  const tabVariants = [
    ['常规', '常规页签', {}],
    ['带红点', '带红点', { dot: true }],
    ['带图标', '带图标', { symbol: 'SettingOutlined' }],
    ['带图标＋红点', '图标红点', { dot: true, symbol: 'SettingOutlined' }],
    ['带数字', '带数字', { count: true }],
    ['带数字＋红点', '数字红点', { count: true, dot: true }],
    ['带下拉', '带下拉', { dropdown: true }]
  ];
  function tabLabel(text, variant){
    const label = h('span', { className: 'oula-tab-label' },
      variant.symbol && icon(variant.symbol), text,
      variant.count && h('span', { className: 'oula-tab-count' }, '22'),
      variant.dot && h('i', { className: 'oula-tab-dot', 'aria-label': '有更新' }),
      variant.dropdown && icon('CaretDownFilled')
    );
    return variant.dropdown ? h(Dropdown, {
      trigger: ['click'],
      menu: { items: [{ key: 'dashboard', label: '概览' }, { key: 'settings', label: '设置' }] }
    }, label) : label;
  }
  const tabItems = (text, variant, count) => Array.from({length: count}, (_, index) => ({
    key: String(index), label: tabLabel(text, variant)
  }));
  const tabGroup = (title, samples) => h('section', { className: 'oula-tab-group' },
    h('h3', null, title), h('div', { className: 'oula-tab-grid' }, ...samples)
  );
  function PillTabs({ explain = false }){
    const [selected, setSelected] = useState(0);
    return h('div', { className: 'button-tabs', role: 'group', 'aria-label': explain ? '带解释的按钮页签' : '按钮页签' },
      ...Array.from({length: 4}, (_, index) => h('button', {
        key: index, type: 'button', 'aria-pressed': index === selected,
        className: 'button-tab' + (index === selected ? ' button-tab-active' : ''),
        onClick: () => setSelected(index)
      }, explain ? h(Tooltip, { title: '切换当前展示选项' }, h('span', { className: 'oula-tab-label' }, '带解释', icon('InfoCircleOutlined'))) : '按钮页签'))
    );
  }
  function tabsDemo(){
    const vertical = [
      ['左侧侧边', 'left', {}], ['右侧侧边', 'right', {}], ['带红点', 'left', { dot: true }],
      ['带图标', 'left', { symbol: 'SettingOutlined' }], ['带数字', 'left', { count: true }],
      ['带数字＋红点', 'left', { count: true, dot: true }]
    ];
    return stack(
      tabGroup('横向页签', tabVariants.map(([title,text,variant]) =>
        field(title, h(Tabs, { className: 'oula-tab-line', items: tabItems(text, variant, 2) })))),
      tabGroup('侧边页签', vertical.map(([title,tabPosition,variant]) =>
        field(title, h(Tabs, { className: 'oula-tab-side', tabPosition, defaultActiveKey: '1', items: tabItems('侧边页签', variant, 3) })))),
      tabGroup('分段页签', [0,1,4,5,2].map(index => {
        const [title,text,variant] = tabVariants[index];
        return field(title, h(Segmented, { 'aria-label': title, options: tabItems(index === 0 ? '选项页签' : text, variant, 2).map(({key,label}) => ({value:key,label})) }));
      })),
      tabGroup('胶囊按钮页签', [field('常规', h(PillTabs)), field('带解释', h(PillTabs, { explain: true }))])
    );
  }
  const paginationDemo = () => stack(
    field('常规分页', h(Pagination, {
      defaultCurrent: 2, total: 85, showSizeChanger: true, showQuickJumper: true,
      pageSizeOptions: [10, 20, 50], showTotal: total => '共 ' + total + ' 条',
      locale: { items_per_page: '条/页', jump_to: '前往', page: '页' }
    })),
    field('简洁分页', h(Pagination, { simple: true, defaultCurrent: 1, total: 50 })),
    field('小尺寸', h(Pagination, { size: 'small', defaultCurrent: 1, total: 50 }))
  );

  function ButtonDemo() {
    const [confirmed, setConfirmed] = useState(false);
    return line(
      h(Button, { type: 'primary', onClick: () => setConfirmed(true) }, '确认'),
      h(Button, { onClick: () => setConfirmed(false) }, '重置'),
      h(Button, { type: 'primary', disabled: true }, '禁用主按钮'),
      confirmed && h('span', { className: 'oula-demo-caption', role: 'status' }, '已确认')
    );
  }

  const select = (label, props) => h(Select, {
    'aria-label': label, placeholder: label, options: departmentOptions,
    className: 'oula-demo-control', allowClear: true, ...props
  });
  const links = () => line(
    h(Button, { type: 'link', href: '#button' }, '查看按钮'),
    h(Button, { type: 'link', href: '#icon', icon: icon('LinkOutlined') }, '查看图标'),
    h(Button, { type: 'link', disabled: true }, '禁用链接')
  );
  const avatarPhotos = [
    'photo-1580489944761-15a19d654956.jpg',
    'photo-1573497491765-dccce02b29df.jpg',
    'photo-1551836022-d5d88e9218df.jpg',
    'photo-1560365163-3e8d64e762ef.jpg'
  ];
  const avatar = props => h(Avatar, { className: 'oula-avatar-sample', ...props });
  const photoAvatar = (index, props) => avatar({
    src: 'assets/components/src/assets/avatars/' + avatarPhotos[index],
    alt: '示例头像 ' + (index + 1),
    ...props
  });

  function AvatarDemo() {
    return stack(
      field('尺寸', line(...[24, 32, 40, 64].map(size => avatar({ key: size, size, icon: icon('UserOutlined') })))),
      field('头像组',
        h(Avatar.Group, { max: { count: 2, popover: { trigger: 'hover' } } },
          ...avatarPhotos.map((file, index) => photoAvatar(index, { key: file }))
        )
      )
    );
  }

  function TagDemo() {
    const [visible, setVisible] = useState(true);
    const [selected, setSelected] = useState(false);
    const colors = [
      ['default', '默认'], ['processing', '处理中'], ['success', '已完成'],
      ['warning', '待处理'], ['error', '失败'], ['gold', '重点'],
      ['cyan', '青色'], ['magenta', '品红'], ['purple', '紫色']
    ];
    const variants = filled => line(...colors.map(([color, label]) =>
      h(Tag, { key: color, color, className: filled ? 'tag-filled' : undefined }, label)
    ));
    return stack(
      field('线框标签', variants(false)),
      field('填色标签', variants(true)),
      field('带图标', line(
        h(Tag, { color: 'success', icon: icon('CheckCircleOutlined') }, '已通过'),
        h(Tag, { color: 'processing', icon: icon('ClockCircleOutlined') }, '处理中'),
        h(Tag, { color: 'error', icon: icon('CloseCircleOutlined') }, '已驳回')
      )),
      field('可关闭、可点击和禁用', line(
        visible ? h(Tag, { closable: true, onClose: () => setVisible(false) }, '可关闭')
          : h(Button, { type: 'link', onClick: () => setVisible(true) }, '恢复标签'),
        h(Tag, { className: 'tag-clickable', onClick: () => setSelected(!selected), color: selected ? 'gold' : 'default' },
          selected ? '已选中' : '点击选择'),
        h(Tag, { disabled: true }, '禁用')
      )),
      field('涨跌标签', line(
        h(Tag, { className: 'tag-rise', icon: icon('ArrowUpOutlined') }, '+1.25%'),
        h(Tag, { className: 'tag-fall', icon: icon('ArrowDownOutlined') }, '−0.80%')
      ))
    );
  }

  function FormDemo() {
    const [submitted, setSubmitted] = useState(false);
    const [form] = Form.useForm();
    return h(Form, {
      form, layout: 'vertical', className: 'oula-demo-form', validateTrigger: 'onBlur',
      onFinish: () => setSubmitted(true), onValuesChange: () => setSubmitted(false)
    },
      h('div', { className: 'oula-demo-fields' },
        h(Form.Item, { label: '申请标题', name: 'title', rules: [{ required: true, whitespace: true, message: '请输入申请标题' }] },
          h(Input, { placeholder: '请输入申请标题', maxLength: 15, showCount: true, allowClear: true })),
        h(Form.Item, { label: '所属部门', name: 'department' },
          h(Select, { placeholder: '请选择部门', options: departmentOptions, showSearch: true, allowClear: true })),
        h(Form.Item, { label: '申请日期', name: 'date' },
          h(DatePicker, { placeholder: '选择日期', cellRender: renderDateCell }))
      ),
      h(Form.Item, { label: '申请原因', name: 'reason', rules: [{ required: true, whitespace: true, message: '请输入申请原因' }] },
        h(Input.TextArea, { placeholder: '请输入申请原因', rows: 3, maxLength: 300, showCount: true })),
      line(h(Button, { type: 'primary', onClick: () => form.submit() }, '确认'),
        h(Button, { onClick: () => { form.resetFields(); setSubmitted(false); } }, '重置'),
        submitted && h('span', { role: 'status' }, '表单校验通过'))
    );
  }

  function StepperDemo() {
    const [value, setValue] = useState(3);
    return h(Space.Compact, { className: 'oula-number-stepper' },
      h(Button, { 'aria-label': '减少数量', disabled: value <= 1, onClick: () => setValue(Math.max(1, value - 1)) }, '−'),
      h(InputNumber, { 'aria-label': '调整数量', min: 1, max: 99, controls: false, value, onChange: setValue }),
      h(Button, { 'aria-label': '增加数量', disabled: value >= 99, onClick: () => setValue(Math.min(99, value + 1)) }, '+')
    );
  }

  const approvalRows = [
    { key: '1', name: '王五', group: '数智科技部', request: '使用公车', status: '待审批', amount: 1000 },
    { key: '2', name: '张三', group: '数智科技部', request: '办公用品', status: '审批通过', amount: 480 },
    { key: '3', name: '李大海', group: '办公室', request: '会议预订', status: '审批驳回', amount: 250 },
    { key: '4', name: '谢丽梅', group: '办公室', request: '差旅申请', status: '审批失效', amount: 1200 },
    { key: '5', name: '许惠', group: '人力资源部', request: '培训申请', status: '待审批', amount: 980 }
  ];
  const approvalColors = { 待审批: 'warning', 审批通过: 'success', 审批驳回: 'error' };

  function TableDemo() {
    const [kind, setKind] = useState('基础表格');
    const [size, setSize] = useState('middle');
    const [record, setRecord] = useState(null);
    const types = ['基础表格', '单选表格', '多选表格', '单元格合并', '列头合并', '树形表格'];
    const rows = kind === '树形表格'
      ? [{ ...approvalRows[0], children: approvalRows.slice(1) }]
      : approvalRows;
    const name = { title: '姓名', dataIndex: 'name', fixed: 'left', width: 128, ellipsis: true };
    const department = { title: '部门', dataIndex: 'group', width: 168,
      onCell: (_, index) => ({ rowSpan: kind === '单元格合并' && index < 2 ? (index === 0 ? 2 : 0) : 1 })
    };
    const request = { title: '申请事项', dataIndex: 'request', width: 180, ellipsis: true };
    const status = { title: '审批状态', dataIndex: 'status', width: 150,
      filters: Object.keys(approvalColors).map(value => ({ value, text: value })),
      onFilter: (value, row) => row.status === value,
      render: value => h(Tag, { color: approvalColors[value], disabled: value === '审批失效' }, value)
    };
    const amount = { title: '费用（元）', dataIndex: 'amount', align: 'right', width: 150,
      sorter: (a, b) => a.amount - b.amount,
      render: value => value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    };
    const action = { title: '操作', key: 'action', fixed: 'right', width: 108,
      render: (_, row) => h(Button, { type: 'link', onClick: () => setRecord(row) }, '查看')
    };
    const columns = kind === '列头合并'
      ? [name, { title: '申请信息', children: [department, request, status, amount] }, action]
      : [name, department, request, status, amount, action];
    const selectionType = { 单选表格: 'radio', 多选表格: 'checkbox' }[kind];
    return stack(
      h(Tabs, { activeKey: kind, onChange: setKind, items: types.map(key => ({ key, label: key })) }),
      h(Segmented, { 'aria-label': '表格行高', value: size, onChange: setSize, options: [
        { label: '紧凑', value: 'small' }, { label: '常规', value: 'middle' }, { label: '宽松', value: 'large' }
      ] }),
      h(Table, {
        key: kind, size, columns, dataSource: rows, scroll: { x: 1200 },
        rowSelection: selectionType ? { type: selectionType, getCheckboxProps: row => ({ disabled: row.status === '审批失效' }) } : undefined,
        pagination: { defaultPageSize: 3, pageSizeOptions: [3, 5, 10], showSizeChanger: true,
          showQuickJumper: true, showTotal: total => '共 ' + total + ' 条' }
      }),
      h(Modal, { title: '申请详情', open: !!record, cancelButtonProps: { style: { display: 'none' } },
        onOk: () => setRecord(null), onCancel: () => setRecord(null) },
      record && stack(record.name + ' · ' + record.request, h(Tag, { color: approvalColors[record.status] }, record.status)))
    );
  }

  const feedback = [
    ['info', '信息提示', '请核对申请信息后提交。'],
    ['success', '操作成功', '申请已提交。'],
    ['warning', '警告提示', '部分信息需要再次核对。'],
    ['error', '操作失败', '保存失败，请稍后重试。']
  ];

  const messageModalTypes = [
    ['info', '信息', 'InfoCircleFilled', '概括描述需要用户做的事情', '提示类消息弹窗，常用于消息提示、确认信息和提交内容。'],
    ['success', '成功', 'CheckCircleFilled', '操作成功', '操作已完成。'],
    ['warning', '提醒', 'ExclamationCircleFilled', '概括描述需要用户做的事情', '一般用于二次确认，或者重要信息告知，只需要用户做是否操作的时候，标题要概括一下核心内容。'],
    ['error', '错误', 'CloseCircleFilled', '确认删除吗？', '一般用于危险操作的二次确认，按钮使用危险按钮。']
  ];

  function MessageModalDemo() {
    const [current, setCurrent] = useState(null);
    const [open, setOpen] = useState(false);
    const [withBody, setWithBody] = useState(true);
    const close = () => setOpen(false);
    const [type, , glyph, title, description] = current || messageModalTypes[0];
    const danger = type === 'error';
    const titleIcon = danger ? 'ExclamationCircleFilled' : glyph;
    const titleTone = danger ? 'warning' : type;

    return stack(
      line(...messageModalTypes.map(item => h(Button, {
        key: item[0],
        type: 'text',
        className: 'oula-message-modal-trigger',
        onClick: () => {
          setCurrent(item);
          setOpen(true);
        }
      }, h('span', { style: { color: 'var(--ant-color-' + item[0] + ')' }, 'aria-hidden': true }, icon(item[2])), item[1])),
      h(Checkbox, { checked: withBody, onChange: e => setWithBody(e.target.checked) }, '显示说明')),
      h(Modal, {
        open, onCancel: close, onOk: close, closable: false, width: 444,
        className: 'oula-message-modal',
        title: h('span', { className: 'oula-message-modal-title' },
          h('span', { style: { color: 'var(--ant-color-' + titleTone + ')' }, 'aria-hidden': true }, icon(titleIcon)),
          title),
        okText: danger ? '删除' : '确定', cancelText: '取消',
        okButtonProps: danger ? { danger: true, className: 'oula-message-modal-danger' } : undefined
      }, withBody && h('p', { className: 'oula-message-modal-copy' }, description))
    );
  }

  function ModalDemo() {
    const [current, setCurrent] = useState(null);
    const close = () => setCurrent(null);
    const types = [['input', '操作配置'], ['tabs', '标签页弹窗'], ['workflow', '流程处理']];
    const title = types.find(([key]) => key === current)?.[1];
    const tabbed = current === 'tabs';
    return stack(
      line(...types.map(([key, label]) => h(Button, { key, onClick: () => setCurrent(key) }, label))),
      h(Modal, {
        open: current !== null, title: tabbed ? undefined : title, onCancel: close, onOk: close,
        className: tabbed ? 'oula-tabbed-modal' : undefined,
        width: tabbed ? 560 : undefined,
        cancelButtonProps: tabbed ? { type: 'default' } : undefined,
        okText: '确定', cancelText: '取消'
      },
      current === 'input' && field('名称', h(Input, { placeholder: '请输入名称', allowClear: true })),
      tabbed && h(Tabs, { 'aria-label': '标签页弹窗', items: [
        { key: 'first', label: '标题一', children: h('p', { className: 'oula-tabbed-modal-copy' },
          '内容区域距离上下左右边距16px，根据内容自适应，最大不能超过屏幕高度的80%，最小高度不小于两行内容') },
        { key: 'second', label: '标题二', children: h('p', { className: 'oula-tabbed-modal-copy' },
          '设置申请所需信息。') }
      ] }),
      current === 'workflow' && stack(
        field('处理方式', h(Radio.Group, { options: ['驳回', '转办', '分发'], defaultValue: '转办' })),
        field('处理部门', h(Select, { options: departmentOptions, placeholder: '请选择部门', className: 'oula-demo-control' })),
        field('处理意见', h(Input.TextArea, { placeholder: '请输入处理意见', rows: 3 }))
      ))
    );
  }

  function FeedbackDemo({ notice }) {
    const { message, notification } = App.useApp();
    const show = (type, title, description) => {
      if (notice) notification[type]({
        title, description,
        actions: h(Button, { type: 'link', onClick: () => notification.destroy() }, '查看详情')
      });
      else message[type](title);
    };
    return line(...feedback.map(([type, title, description]) =>
      h(Button, { key: type, onClick: () => show(type, title, description) }, title)
    ), !notice && h(Button, { onClick: () => message.loading('正在处理…', 2) }, '加载中'));
  }

  function AlertDemo() {
    const [details, setDetails] = useState(null);
    return stack(
      field('通知条', stack(...feedback.map(([type, title]) =>
        h(Alert, { key: type, type, title, showIcon: true, closable: true })
      ))),
      field('带说明卡片', stack(...feedback.map(([type, title, description]) =>
        h(Alert, { key: type, type, title, description, showIcon: true, closable: true,
          className: 'oula-alert-card',
          action: h(Button, {
            type: 'default',
            className: 'oula-alert-details',
            style: {
              '--alert-action-color': 'var(--ant-color-' + type + ')',
              '--alert-action-active': 'var(--ant-color-' + type + '-active)'
            },
            onClick: () => setDetails([title, description])
          }, '查看详情') })
      ))),
      h(Modal, { open: !!details, title: details?.[0], onCancel: () => setDetails(null),
        onOk: () => setDetails(null), cancelButtonProps: { style: { display: 'none' } } }, details?.[1])
    );
  }

  const placements = [
    ['topLeft', '上左'], ['top', '上方'], ['topRight', '上右'],
    ['bottomLeft', '下左'], ['bottom', '下方'], ['bottomRight', '下右'],
    ['leftTop', '左上'], ['left', '左方'], ['leftBottom', '左下'],
    ['rightTop', '右上'], ['right', '右方'], ['rightBottom', '右下']
  ];

  function PopconfirmDemo() {
    const { message } = App.useApp();
    return h('div', { className: 'oula-placement-grid' }, ...placements.map(([placement, label]) =>
      h(Popconfirm, { key: placement, placement, title: '确认操作',
        description: '是否继续执行此操作？', okText: '确定', cancelText: '取消',
        onConfirm: () => message.success('已确认') },
      h(Button, { block: true }, label))
    ));
  }

  function TooltipDemo() {
    const [arrow, setArrow] = useState(true);
    return stack(
      h(Segmented, { options: ['显示箭头', '隐藏箭头'], value: arrow ? '显示箭头' : '隐藏箭头',
        onChange: value => setArrow(value === '显示箭头') }),
      h('div', { className: 'oula-placement-grid' }, ...placements.map(([placement, label]) =>
        h(Tooltip, { key: placement, placement, arrow, trigger: ['hover', 'focus'], title: '提示显示在' + label },
          h(Button, { block: true }, label))
      ))
    );
  }

  const results = [
    ['info', '操作提示', '请核对信息后继续。'],
    ['success', '操作成功', '申请已提交。'],
    ['warning', '操作警告', '请确认风险后继续。'],
    ['error', '操作失败', '请稍后重新操作。']
  ];

  function ResultDemo() {
    const { message } = App.useApp();
    return h('div', { className: 'oula-result-grid' }, ...results.map(([status, title, subTitle]) =>
      h(Result, { key: status, status, title, subTitle, extra: h(Button, {
        type: 'primary', onClick: () => message.info(status === 'error' ? '已重新发起操作' : subTitle)
      }, status === 'error' ? '重新操作' : '查看详情') })
    ));
  }

  const progressCases = [
    { label: '等待中', percent: 0, format: () => '等待中' },
    { label: '进行中', percent: 50, status: 'active' },
    { label: '警告', percent: 60, strokeColor: 'var(--ant-color-warning)' },
    { label: '失败', percent: 35, status: 'exception' },
    { label: '完成', percent: 100, status: 'success' }
  ];
  const progress = ({ label, ...props }, extra) => h(Progress, { key: label, 'aria-label': label, ...props, ...extra });
  function ProgressDemo() {
    return stack(
      field('线形进度', stack(...progressCases.map(item => progress(item)))),
      field('环形进度', line(...progressCases.slice(1).map(item => progress(item, { type: 'circle', size: 64 })))),
      field('内嵌百分比', stack(...progressCases.slice(1).map(item =>
        progress(item, { percentPosition: { align: 'center', type: 'inner' }, size: ['100%', 18] }))))
    );
  }

  function ListDemo() {
    const { message } = App.useApp();
    const approvals = ['审批单 A001', '审批单 A002'];
    return stack(
      field('基础列表', h(List, { bordered: true, dataSource: ['列表项一', '列表项二'],
        renderItem: (name, index) => h(List.Item, null,
          h(List.Item.Meta, { title: name, description: index === 0 ? '2026年5月29日' : '2026年5月28日' }))
      })),
      field('带操作列表', h(List, { bordered: true, dataSource: approvals,
        renderItem: name => h(List.Item, { actions: [h(Button, {
          key: 'view', type: 'link', onClick: () => message.info(name)
        }, '查看')] }, name)
      })),
      field('带头像列表', h(List, { bordered: true, dataSource: [{ name: '张三', role: '产品经理' }],
        renderItem: person => h(List.Item, null, h(List.Item.Meta, {
          avatar: h(Avatar, { icon: icon('UserOutlined') }), title: person.name, description: person.role
        }))
      }))
    );
  }

  const emptyStates = [
    ['data', '暂无数据'], ['favorites', '暂无收藏'], ['notification', '暂无消息'],
    ['search', '暂无搜索结果'], ['contacts', '暂无联系人'],
    ['permission', '暂无访问权限'], ['network', '网络连接异常']
  ];
  const emptyIllustration = (name, description, className) =>
    h(Empty, { image: 'vendor/empty-svg/' + name + '.svg', description, className });

  function EmptyDemo() {
    const [scale, setScale] = useState('紧凑');
    return stack(
      h(Segmented, { value: scale, onChange: setScale, options: ['紧凑', '宽松'] }),
      h('div', { className: 'oula-empty-grid' }, ...emptyStates.map(([name, label]) =>
        h(Card, { key: name, size: 'small' },
          emptyIllustration(name, label, scale === '紧凑' ? 'oula-empty-compact' : 'oula-empty-roomy'))
      ))
    );
  }

  const renderEmpty = component => component === 'Select' || component === 'Cascader'
    ? emptyIllustration('search', '暂无搜索结果', 'oula-empty-compact')
    : emptyIllustration('data', '暂无数据', 'oula-empty-compact');

  function mountStatisticControls() {
    for (const node of document.querySelectorAll('#statistic [data-oula-stat-icon]')) {
      const name = node.dataset.oulaStatIcon;
      ReactDOM.createRoot(node).render(h('span', { 'aria-hidden': 'true' }, icon(name)));
    }
    for (const legacy of document.querySelectorAll('#statistic .tp-smart-select')) {
      const trigger = legacy.querySelector('.tp-smart-select-trigger');
      const entries = [...legacy.querySelectorAll('.tp-smart-select-option')];
      if (!trigger || !entries.length) continue;
      const mount = document.createElement('div');
      mount.className = 'tp-smart-select oula-live-demo oula-stat-select';
      legacy.replaceWith(mount);
      const values = entries.map(item => item.textContent.trim());
      ReactDOM.createRoot(mount).render(h(ConfigProvider, { theme, locale, renderEmpty, getPopupContainer: () => mount },
        h(Select, { defaultValue: trigger.textContent.trim(), options: options(values),
          'aria-label': trigger.getAttribute('aria-label') || '选择统计部门', className: 'oula-demo-control',
          onChange: value => entries[values.indexOf(value)]?.click() })
      ));
    }
  }

  const examples = {
    empty: EmptyDemo,
    list: ListDemo,
    table: TableDemo,
    modal: ModalDemo,
    'modal-msg': MessageModalDemo,
    notification: () => h(FeedbackDemo, { notice: true }),
    message: FeedbackDemo,
    alert: AlertDemo,
    popconfirm: PopconfirmDemo,
    tooltip: TooltipDemo,
    result: ResultDemo,
    progress: ProgressDemo,
    icon: () => h('div', { className: 'oula-demo-icons' },
      ...[
        ['SearchOutlined', '搜索'], ['PlusOutlined', '新增'], ['EditOutlined', '编辑'],
        ['DeleteOutlined', '删除'], ['FilterOutlined', '筛选'], ['DownloadOutlined', '下载'],
        ['CalendarOutlined', '日期'], ['TeamOutlined', '人员']
      ].map(([name, label]) => h(Tooltip, { key: name, title: name },
        h('span', { className: 'oula-demo-icon' }, icon(name), h('span', null, label))
      ))
    ),
    button: ButtonDemo,
    link: links,
    layout: () => stack(
      h(Row, { gutter: [12, 12] }, ...[1, 2, 3].map(value => h(Col, { key: value, xs: 24, sm: 8 },
        h('div', { className: 'oula-demo-grid-cell' }, '8 / 24')
      ))),
      h(Row, { gutter: [12, 12] },
        h(Col, { xs: 24, sm: 16 }, h('div', { className: 'oula-demo-grid-cell' }, '16 / 24')),
        h(Col, { xs: 24, sm: 8 }, h('div', { className: 'oula-demo-grid-cell' }, '8 / 24'))
      )
    ),
    divider: () => stack(
      h('span', null, '内容区块一'),
      h(Divider, { variant: 'solid' }, '实线'),
      h('span', null, '内容区块二'),
      h(Divider, { variant: 'dashed' }, '虚线'),
      h('div', null, '详情', h(Divider, { orientation: 'vertical' }), '编辑')
    ),
    'nav-menu': () => stack(
      field('水平菜单', h(Menu, { mode: 'horizontal', defaultSelectedKeys: ['overview'], items: menuItems })),
      field('内联菜单', h(Menu, { mode: 'inline', defaultSelectedKeys: ['general'], defaultOpenKeys: ['assets'], items: menuItems }))
    ),
    tabs: tabsDemo,
    pagination: paginationDemo,
    steps: StepsDemo,
    input: () => h('div', { className: 'oula-demo-fields' },
      field('基础输入', h(Input, { 'aria-label': '基础输入', placeholder: '请输入内容', allowClear: true })),
      field('带前缀', h(Input, { 'aria-label': '联系人姓名', placeholder: '请输入姓名', prefix: icon('UserOutlined') })),
      field('密码', h(Input.Password, { 'aria-label': '密码', placeholder: '请输入密码' })),
      field('文本域', h(Input.TextArea, { 'aria-label': '备注', placeholder: '请输入备注', rows: 2, maxLength: 60, showCount: true })),
      field('禁用', h(Input, { disabled: true, defaultValue: '不可编辑' })),
      field('错误', h(Input, { 'aria-label': '错误状态', status: 'error', placeholder: '请输入有效内容' }))
    ),
    'input-number': () => line(
      field('步进按钮', h(StepperDemo)),
      field('错误', h(InputNumber, { 'aria-label': '数字错误状态', status: 'error', defaultValue: 0 })),
      field('数量', h(InputNumber, { 'aria-label': '数量', min: 1, max: 99, defaultValue: 3 })),
      field('金额', h(InputNumber, { 'aria-label': '金额', min: 0, step: 0.5, precision: 2, defaultValue: 12.5, prefix: '¥' })),
      field('禁用', h(InputNumber, { disabled: true, defaultValue: 10 }))
    ),
    select: () => line(
      field('单选', select('请选择部门', { showSearch: true })),
      field('多选', select('请选择多个部门', { mode: 'multiple', showSearch: true })),
      field('错误', select('请选择有效部门', { status: 'error' })),
      field('警告', select('请复核部门', { status: 'warning' })),
      field('禁用', select('不可选择', { disabled: true }))
    ),
    cascader: () => h(Cascader, { 'aria-label': '选择部门和人员', placeholder: '请选择部门和人员',
      options: directory.map(group => ({ label: group.label, value: group.label, children: options(group.members) })),
      displayRender: labels => labels.flatMap((label, index) => index === 0 ? [label] : [
        h('span', { key: index, className: 'oula-cascader-separator' }, '/'), label
      ]),
      showSearch: true, className: 'oula-demo-control' }),
    'time-picker': () => line(
      field('单个时间', h(TimePicker, { 'aria-label': '单个时间', format: 'HH:mm', placeholder: '选择时间' })),
      field('时间范围', h(TimeRangeDemo))
    ),
    'date-picker': () => line(
      field('单个日期', h(DatePicker, { 'aria-label': '单个日期', placeholder: '选择日期', cellRender: renderDateCell })),
      field('日期范围', h(DatePicker.RangePicker, { placeholder: ['开始日期', '结束日期'], cellRender: renderDateCell }))
    ),
    contacts: ContactsDemo,
    radio: () => stack(
      h(Radio.Group, { 'aria-label': '单选框', defaultValue: departmentNames[0], options: departmentOptions }),
      h(Radio.Group, { 'aria-label': '按钮型单选框', defaultValue: '设计', optionType: 'button', buttonStyle: 'solid',
        options: ['设计', '开发', '测试'] })
    ),
    checkbox: () => stack(
      h(Checkbox.Group, { 'aria-label': '选择部门', defaultValue: [departmentNames[0]], options: departmentOptions }),
      line(h(Checkbox, { disabled: true }, '禁用'), h(Checkbox, { indeterminate: true, disabled: true }, '半选'))
    ),
    switch: () => line(
      field('普通', h(Switch, { 'aria-label': '通知开关', defaultChecked: true })),
      field('带文字', h(Switch, { 'aria-label': '功能开关', checkedChildren: '开启', unCheckedChildren: '关闭' })),
      field('禁用', h(Switch, { 'aria-label': '禁用开关', disabled: true }))
    ),
    slider: () => stack(
      field('单值滑块', h(Slider, { defaultValue: 35, min: 0, max: 100, ariaLabelForHandle: '单值滑块' })),
      field('范围滑块', h(Slider, { range: true, defaultValue: [20, 70], min: 0, max: 100, ariaLabelForHandle: ['最小值', '最大值'] }))
    ),
    upload: () => stack(
      h(Upload, { beforeUpload: () => false, multiple: true },
        h(Button, { icon: icon('UploadOutlined') }, '选择文件')
      ),
      h(Upload.Dragger, { beforeUpload: () => false, multiple: true },
        h('p', { className: 'ant-upload-drag-icon' }, icon('InboxOutlined')),
        h('p', { className: 'ant-upload-text' }, '点击或拖拽文件到此区域'),
        h('p', { className: 'ant-upload-hint' }, '文件仅在当前演示中显示')
      )
    ),
    rate: () => line(
      field('整星评分', h(Rate, { defaultValue: 3, tooltips: ['很差', '较差', '一般', '良好', '很好'] })),
      field('半星评分', h(Rate, { allowHalf: true, defaultValue: 2.5 })),
      field('只读评分', h(Rate, { disabled: true, defaultValue: 4 }))
    ),
    avatar: AvatarDemo,
    tag: TagDemo,
    badge: () => stack(
      field('圆点与计数', line(
        h(Badge, { dot: true }, avatar({ shape: 'square', icon: icon('BellOutlined') })),
        h(Badge, { count: 5 }, avatar({ shape: 'square', icon: icon('UserOutlined') })),
        h(Badge, { count: 120, overflowCount: 99 }, avatar({ shape: 'square', icon: icon('MailOutlined') }))
      )),
      field('状态', line(
        h(Badge, { status: 'success', text: '成功' }), h(Badge, { status: 'processing', text: '处理中' }),
        h(Badge, { status: 'warning', text: '待处理' }), h(Badge, { status: 'error', text: '失败' })
      ))
    ),
    form: FormDemo
  };

  const upgradedSections = new Set(['empty', 'list', 'table', 'modal', 'modal-msg', 'notification', 'message', 'alert', 'popconfirm', 'tooltip', 'result', 'progress', 'input-number', 'select', 'avatar', 'tag', 'badge', 'form']);

  const titles = { icon: 'Ant Design 常用图标', link: '链接按钮' };

  function mountIconTabs() {
    const mount = document.getElementById('icon-tabs');
    const categories = [
      ['line', '线框 Line'], ['fill', '填充 Fill'],
      ['color', '彩色 Color'], ['cursor', '光标 Cursor']
    ];
    const items = categories.map(([key, label]) => {
      const panel = document.getElementById('icon-panel-' + key);
      return {
        key, label, forceRender: true,
        children: h('div', { ref: container => {
          if (!container) return;
          container.append(panel);
          panel.style.removeProperty('display');
        } })
      };
    });
    ReactDOM.createRoot(mount).render(
      h(ConfigProvider, { theme, locale }, h(Tabs, { id: 'icon-gallery-tabs', defaultActiveKey: 'line', items }))
    );
  }

  function mountExamples() {
    mountIconTabs();
    mountStatisticControls();
    for (const [id, Demo] of Object.entries(examples)) {
      const heading = document.querySelector('#' + id + ' > :is(.section-title, .ds-section-title), h2#' + id);
      if (!heading) continue;
      const mount = document.createElement('div');
      mount.className = 'oula-live-demo';
      if (upgradedSections.has(id)) {
        const section = heading.parentElement;
        section.dataset.oulaControls = 'true';
        section.replaceChildren(heading, mount);
      } else {
        heading.after(mount);
      }
      ReactDOM.createRoot(mount).render(
        h(ConfigProvider, { theme, locale, renderEmpty, getPopupContainer: () => mount },
          h(App, null, h(Card, { title: titles[id] ?? '欧拉组件示例', size: 'small' }, h(Demo)))
        )
      );
      if (id === 'time-picker') {
        const playground = document.getElementById('oula-time-playground');
        if (playground) ReactDOM.createRoot(playground).render(
          h(ConfigProvider, { theme, locale }, h(TimePickerPlayground))
        );
      }
    }
  }

  // The legacy showcase replaces some section contents during initialization.
  window.addEventListener('load', () => setTimeout(mountExamples, 0), { once: true });
})();
