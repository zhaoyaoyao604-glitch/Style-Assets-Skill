# 骨架模板（新建模式专用）

> 生成新页面时，按此模板创建完整 HTML 文件。文件放在项目根目录（与 `vendor/` 同级），通过 `./vendor/` 引用资源。

## 完整 HTML 骨架

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <script>if (/(?:^|\s|\()Win(?:dows|32|64)\b/i.test([navigator.userAgentData?.platform, navigator.platform, navigator.userAgent].join(" "))) document.documentElement.dataset.oulaFontPlatform = "windows";</script>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>页面标题 - 欧拉设计系统</title>

  <!-- ========== @nfjj/theme-antd_v6 真实复写体系（变量层 → 复写层 → 全局/工具类） ========== -->
  <link rel="stylesheet" href="./vendor/theme-variables.css">
  <link rel="stylesheet" href="./vendor/theme-variables-ext.css">
  <link rel="stylesheet" href="./vendor/theme-override.css">
  <link rel="stylesheet" href="./vendor/theme-global.css">
  <link rel="stylesheet" href="./vendor/theme-page-styles.css">

  <!-- ========== oula 审美层 ========== -->
  <link rel="stylesheet" href="./vendor/oula-patterns.css">

  <!-- ========== Ant Design v6.3.6 基础样式 ========== -->
  <link rel="stylesheet" href="./vendor/antd.min.css">
</head>
<body>
  <div id="root"></div>

  <!-- ========== React 18 UMD ========== -->
  <script src="./vendor/react.production.min.js"></script>
  <script src="./vendor/react-dom.production.min.js"></script>

  <!-- ========== dayjs（必须在 antd JS 之前） ========== -->
  <script src="./vendor/dayjs.min.js"></script>
  <script src="./vendor/dayjs-zh-cn.js"></script>

  <!-- ========== Antd v6.3.6 + 图标 + ECharts ========== -->
  <script src="./vendor/antd.min.js"></script>
  <script src="./vendor/antd-zh-cn.js"></script>
  <script src="./vendor/icons.min.js"></script>
  <script src="./vendor/echarts.min.js"></script>
  <script src="./vendor/oula-echarts-theme.js"></script>

  <!-- ========== Babel 运行时 JSX 编译 ========== -->
  <script src="./vendor/babel-standalone.min.js"></script>
```

## 兜底修复 `<style>` 块

> 处理 Antd v6 CSS-in-JS 运行时残留。放在 `<head>` 中，确保首屏即生效。
> 与下方 `setTimeout` 块共同构成双保险：`<style>` 负责首屏，`setTimeout` 负责对抗 CSS-in-JS 延迟注入。
> **修改 CSS 修复规则时，`<style>` 和 `setTimeout` 必须同步更新。**

```html
  <!-- ========== 兜底修复：Antd v6 CSS-in-JS 残留 ========== -->
  <style>
    /* === Wave shadow 全局覆盖 === */
    html { --antd-wave-shadow-color: var(--color-primary-5) !important; }

    /* === Checkbox 欧拉设计稿规范 === */
    .ant-checkbox{background:#fff!important;border-color:#D9D9D9!important;}
    .ant-checkbox-wrapper:not(.ant-checkbox-wrapper-disabled):hover .ant-checkbox,.ant-checkbox:not(.ant-checkbox-disabled):hover{border-color:#D68E10!important;}
    .ant-checkbox-checked{background:linear-gradient(135deg,#F9DF9C,#EBC07B)!important;border-color:transparent!important;}
    .ant-checkbox-checked::after{border-color:#8A4E00!important;}
    .ant-checkbox-wrapper:not(.ant-checkbox-wrapper-disabled):hover .ant-checkbox-checked:not(.ant-checkbox-disabled),.ant-checkbox-checked:not(.ant-checkbox-disabled):hover{background:linear-gradient(135deg,#F9DF9C,#EBC07B)!important;border-color:transparent!important;}
    .ant-checkbox-indeterminate{background:#fff!important;border-color:#D9D9D9!important;}
    .ant-checkbox-indeterminate::after{background:linear-gradient(135deg,#F9DF9C,#EBC07B)!important;border:0!important;width:8px!important;height:8px!important;border-radius:2px!important;}
    .ant-checkbox-indeterminate:hover{background:#fff!important;border-color:#D9D9D9!important;}
    .ant-checkbox-disabled{background:#F5F5F5!important;border-color:#D9D9D9!important;}
    .ant-checkbox-disabled.ant-checkbox-checked{background:#F5F5F5!important;border-color:#D9D9D9!important;}
    .ant-checkbox-disabled.ant-checkbox-checked::after{border-color:#BFBFBF!important;}
    .ant-checkbox-disabled.ant-checkbox-indeterminate::after{background:#BFBFBF!important;border:0!important;width:8px!important;height:8px!important;border-radius:2px!important;}
    .ant-checkbox:has(.ant-checkbox-input:focus-visible){outline:2px solid #D68E10!important;outline-offset:1px!important;}
    .ant-table-thead .ant-checkbox-checked,.ant-table-tbody .ant-checkbox-checked{background:linear-gradient(135deg,#F9DF9C,#EBC07B)!important;border-color:transparent!important;}
    .ant-table-thead .ant-checkbox-checked::after,.ant-table-tbody .ant-checkbox-checked::after{border-color:#8A4E00!important;}
    .ant-checkbox{transition:none!important;animation:none!important;}
    .ant-checkbox::after{transition:none!important;animation:none!important;}

    /* === Tag 线框型边框同色修复 === */
    body .ant-tag.ant-tag-cyan:not(.tag-filled){border-color:#13c2c2!important;}
    body .ant-tag.ant-tag-magenta:not(.tag-filled){border-color:#eb2f96!important;}
    body .ant-tag.ant-tag-purple:not(.tag-filled){border-color:#722ed1!important;}
    body .ant-tag.ant-tag-gold:not(.tag-filled){border-color:#d48806!important;}

    /* === Tag 填色型覆盖 === */
    body .tag-filled.ant-tag-gold{background:#fffbe6!important;border:1px solid transparent!important;color:#d48806!important;}
    body .tag-filled.ant-tag-cyan{background:#e6fffb!important;border:1px solid transparent!important;color:#13c2c2!important;}
    body .tag-filled.ant-tag-magenta{background:#fff0f6!important;border:1px solid transparent!important;color:#eb2f96!important;}
    body .tag-filled.ant-tag-purple{background:#f9f0ff!important;border:1px solid transparent!important;color:#722ed1!important;}

    /* === Tag 涨跌标签 === */
    body .ant-tag.tag-rise{color:var(--color-rise,#f54940)!important;background:var(--color-error-1,#fff3f0)!important;border:1px solid transparent!important;}
    body .ant-tag.tag-fall{color:var(--color-fall,#00b99a)!important;background:var(--color-success-1,#e1faf2)!important;border:1px solid transparent!important;}

    /* === Tag 可点击标签填色型hover === */
    .ant-tag.tag-clickable.tag-filled.ant-tag-success:hover{background:#98edd4!important;}
    .ant-tag.tag-clickable.tag-filled.ant-tag-error:hover{background:#ffeae6!important;}
    .ant-tag.tag-clickable.tag-filled.ant-tag-warning:hover{background:#ffe4c9!important;}
    .ant-tag.tag-clickable.tag-filled.ant-tag-processing:hover{background:#d6ecff!important;}
    .ant-tag.tag-clickable.tag-filled.ant-tag-gold:hover{background:#fff1b8!important;}
    .ant-tag.tag-clickable.tag-filled.ant-tag-cyan:hover{background:#b5f5ec!important;}
    .ant-tag.tag-clickable.tag-filled.ant-tag-magenta:hover{background:#ffd6e7!important;}
    .ant-tag.tag-clickable.tag-filled.ant-tag-purple:hover{background:#efdbff!important;}

    /* === Select 多选标签中性灰底 === */
    .ant-select-multiple .ant-select-selection-item{border:none!important;background:rgba(0,0,0,0.06)!important;color:rgba(0,0,0,0.88)!important;border-radius:4px!important;}

    /* === Progress 状态色 === */
    .ant-progress-status-normal .ant-progress-bg,.ant-progress-status-active .ant-progress-bg{background:var(--gradient-primary-1)!important;}
    .ant-progress-status-success .ant-progress-bg{background:var(--color-success-6)!important;}
    .ant-progress-status-exception .ant-progress-bg{background:var(--color-error-6)!important;}

    /* === Radio.Button solid 选中态 === */
    .ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled){background:transparent!important;border-color:var(--color-primary-6)!important;color:var(--color-primary-6)!important;}
    .ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled)::before{background-color:var(--color-primary-6)!important;}

    /* === Avatar 辅助色轮换 === */
    .showcase-avatar-1{background:var(--color-secondary-1)!important;color:var(--color-secondary-6)!important;}
    .showcase-avatar-2{background:var(--color-success-1)!important;color:var(--color-success-6)!important;}
    .showcase-avatar-3{background:var(--color-warning-1)!important;color:var(--color-warning-6)!important;}
    .showcase-avatar-4{background:var(--color-error-1)!important;color:var(--color-error-6)!important;}

    /* === DatePicker 选中态 === */
    .ant-picker-cell-selected .ant-picker-cell-inner,.ant-picker-cell-range-start .ant-picker-cell-inner,.ant-picker-cell-range-end .ant-picker-cell-inner{background:var(--gradient-primary-1)!important;color:var(--color-primary-7)!important;border-radius:50%!important;}
    .ant-picker-month-panel .ant-picker-cell-selected .ant-picker-cell-inner,.ant-picker-year-panel .ant-picker-cell-selected .ant-picker-cell-inner,.ant-picker-decade-panel .ant-picker-cell-selected .ant-picker-cell-inner{border-radius:16px!important;}
    .ant-picker-week-panel-row td::before,.ant-picker-week-panel-row .ant-picker-cell::before{background:transparent!important;}
    .ant-picker-week-panel-row:hover{background:var(--gradient-primary-2)!important;clip-path:inset(0 round 64px);}
    .ant-picker-week-panel-row:hover td{background:transparent!important;}
    .ant-picker-week-panel-row:hover .ant-picker-cell-inner{color:var(--color-primary-8)!important;background:transparent!important;}
    .ant-picker-week-panel-row-selected,.ant-picker-week-panel-row-selected:hover{background:var(--gradient-primary-1)!important;clip-path:inset(0 round 64px);}
    .ant-picker-week-panel-row-selected td,.ant-picker-week-panel-row-selected:hover td{background:transparent!important;}
    .ant-picker-week-panel .ant-picker-cell-inner:hover{background:transparent!important;}
    .ant-picker-week-panel-row-selected .ant-picker-cell .ant-picker-cell-inner{color:var(--color-primary-8)!important;background:transparent!important;}
    .ant-picker-cell-in-range,.ant-picker-cell-range-hover,.ant-picker-cell-range-hover-start,.ant-picker-cell-range-hover-end{background:transparent!important;}
    .ant-picker-cell-in-range .ant-picker-cell-inner,.ant-picker-cell-range-hover .ant-picker-cell-inner{background:transparent!important;}
    .ant-picker-cell-in-range .ant-picker-cell-inner::before,.ant-picker-cell-in-view.ant-picker-cell-in-range::before{background:var(--color-primary-1)!important;}
    .ant-picker-today-btn,.ant-picker-now-btn{color:var(--color-primary-6)!important;}
    .ant-picker-today-btn:hover,.ant-picker-now-btn:hover{color:var(--color-primary-5)!important;}

    /* === Table 选中行固定列修复 === */
    body .ant-table-row-selected>td{background:var(--color-primary-1)!important;}
    body .ant-table-row-selected>td.ant-table-cell-fix-start,body .ant-table-row-selected>td.ant-table-cell-fix-end{background:var(--color-primary-1)!important;}
    body .ant-table-row:hover>td.ant-table-cell-fix-start,body .ant-table-row:hover>td.ant-table-cell-fix-end{background:var(--neutral-bg-lighter)!important;}
    body .ant-table-row-selected:hover>td{background:var(--color-primary-2)!important;}
    body .ant-table-row-selected:hover>td.ant-table-cell-fix-start,body .ant-table-row-selected:hover>td.ant-table-cell-fix-end{background:var(--color-primary-2)!important;}

    /* === Timeline 圆点颜色排除 Steps 金色主题泄漏 === */
    .ant-timeline .ant-timeline-item-icon{border-color:var(--ant-cmp-steps-item-icon-dot-color,var(--color-primary-6))!important;background:transparent!important;}
    .ant-timeline .ant-timeline-item-icon .ant-steps-icon{color:var(--ant-cmp-steps-item-icon-dot-color,var(--color-primary-6))!important;}

    /* === Tabs nav 间距恢复 === */
    .ant-tabs-nav{margin-bottom:16px!important;}

    /* === Tag 带图标收紧间距 === */
    .ant-tag .anticon{margin-inline-start:0!important;margin-inline-end:0!important;}
    .ant-tag .anticon+span{margin-inline-start:0!important;}
  </style>
```

## 兜底修复 `setTimeout` 块

> 延迟 300ms 注入，对抗 Antd v6 CSS-in-JS 延迟注入。**规则与 `<style>` 块同步维护。**
> 同时包含 Tag 可点击 hover 事件绑定（class toggle + 动态注入 `<style>`，对抗 CSS-in-JS）。

```html
  <script>
    setTimeout(function () {
      var s = document.createElement('style');
      s.id = 'antd6-final-fixes';
      s.textContent = [
        '.ant-checkbox{background:#fff!important;border-color:#D9D9D9!important;}',
        '.ant-checkbox-wrapper:not(.ant-checkbox-wrapper-disabled):hover .ant-checkbox,.ant-checkbox:not(.ant-checkbox-disabled):hover{border-color:#D68E10!important;}',
        '.ant-checkbox-checked{background:linear-gradient(135deg,#F9DF9C,#EBC07B)!important;border-color:transparent!important;}',
        '.ant-checkbox-checked::after{border-color:#8A4E00!important;}',
        '.ant-checkbox-wrapper:not(.ant-checkbox-wrapper-disabled):hover .ant-checkbox-checked:not(.ant-checkbox-disabled),.ant-checkbox-checked:not(.ant-checkbox-disabled):hover{background:linear-gradient(135deg,#F9DF9C,#EBC07B)!important;border-color:transparent!important;}',
        '.ant-checkbox-indeterminate{background:#fff!important;border-color:#D9D9D9!important;}',
        '.ant-checkbox-indeterminate::after{background:linear-gradient(135deg,#F9DF9C,#EBC07B)!important;border:0!important;width:8px!important;height:8px!important;border-radius:2px!important;}',
        '.ant-checkbox-indeterminate:hover{background:#fff!important;border-color:#D9D9D9!important;}',
        '.ant-checkbox-disabled{background:#F5F5F5!important;border-color:#D9D9D9!important;}',
        '.ant-checkbox-disabled.ant-checkbox-checked{background:#F5F5F5!important;border-color:#D9D9D9!important;}',
        '.ant-checkbox-disabled.ant-checkbox-checked::after{border-color:#BFBFBF!important;}',
        '.ant-checkbox-disabled.ant-checkbox-indeterminate::after{background:#BFBFBF!important;border:0!important;width:8px!important;height:8px!important;border-radius:2px!important;}',
        '.ant-checkbox:has(.ant-checkbox-input:focus-visible){outline:2px solid #D68E10!important;outline-offset:1px!important;}',
        '.ant-table-thead .ant-checkbox-checked,.ant-table-tbody .ant-checkbox-checked{background:linear-gradient(135deg,#F9DF9C,#EBC07B)!important;border-color:transparent!important;}',
        '.ant-table-thead .ant-checkbox-checked::after,.ant-table-tbody .ant-checkbox-checked::after{border-color:#8A4E00!important;}',
        '.ant-checkbox{transition:none!important;animation:none!important;}',
        '.ant-checkbox::after{transition:none!important;animation:none!important;}',
        'body .ant-tag.ant-tag-cyan:not(.tag-filled){border-color:#13c2c2!important;}',
        'body .ant-tag.ant-tag-magenta:not(.tag-filled){border-color:#eb2f96!important;}',
        'body .ant-tag.ant-tag-purple:not(.tag-filled){border-color:#722ed1!important;}',
        'body .ant-tag.ant-tag-gold:not(.tag-filled){border-color:#d48806!important;}',
        'body .tag-filled.ant-tag-gold{background:#fffbe6!important;border:1px solid transparent!important;color:#d48806!important;}',
        'body .tag-filled.ant-tag-cyan{background:#e6fffb!important;border:1px solid transparent!important;color:#13c2c2!important;}',
        'body .tag-filled.ant-tag-magenta{background:#fff0f6!important;border:1px solid transparent!important;color:#eb2f96!important;}',
        'body .tag-filled.ant-tag-purple{background:#f9f0ff!important;border:1px solid transparent!important;color:#722ed1!important;}',
        'body .ant-tag.tag-rise{color:var(--color-rise,#f54940)!important;background:var(--color-error-1,#fff3f0)!important;border:1px solid transparent!important;}',
        'body .ant-tag.tag-fall{color:var(--color-fall,#00b99a)!important;background:var(--color-success-1,#e1faf2)!important;border:1px solid transparent!important;}',
        '.ant-tag.tag-clickable.tag-filled.ant-tag-success:hover{background:#98edd4!important;}',
        '.ant-tag.tag-clickable.tag-filled.ant-tag-error:hover{background:#ffeae6!important;}',
        '.ant-tag.tag-clickable.tag-filled.ant-tag-warning:hover{background:#ffe4c9!important;}',
        '.ant-tag.tag-clickable.tag-filled.ant-tag-processing:hover{background:#d6ecff!important;}',
        '.ant-tag.tag-clickable.tag-filled.ant-tag-gold:hover{background:#fff1b8!important;}',
        '.ant-tag.tag-clickable.tag-filled.ant-tag-cyan:hover{background:#b5f5ec!important;}',
        '.ant-tag.tag-clickable.tag-filled.ant-tag-magenta:hover{background:#ffd6e7!important;}',
        '.ant-tag.tag-clickable.tag-filled.ant-tag-purple:hover{background:#efdbff!important;}',
        '.ant-select-multiple .ant-select-selection-item{border:none!important;background:rgba(0,0,0,0.06)!important;color:rgba(0,0,0,0.88)!important;border-radius:4px!important;}',
        '.ant-progress-status-normal .ant-progress-bg,.ant-progress-status-active .ant-progress-bg{background:var(--gradient-primary-1)!important;}',
        '.ant-progress-status-success .ant-progress-bg{background:var(--color-success-6)!important;}',
        '.ant-progress-status-exception .ant-progress-bg{background:var(--color-error-6)!important;}',
        '.ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled){background:transparent!important;border-color:var(--color-primary-6)!important;color:var(--color-primary-6)!important;}',
        '.ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled)::before{background-color:var(--color-primary-6)!important;}',
        '.showcase-avatar-1{background:var(--color-secondary-1)!important;color:var(--color-secondary-6)!important;}',
        '.showcase-avatar-2{background:var(--color-success-1)!important;color:var(--color-success-6)!important;}',
        '.showcase-avatar-3{background:var(--color-warning-1)!important;color:var(--color-warning-6)!important;}',
        '.showcase-avatar-4{background:var(--color-error-1)!important;color:var(--color-error-6)!important;}',
        '.ant-picker-cell-selected .ant-picker-cell-inner,.ant-picker-cell-range-start .ant-picker-cell-inner,.ant-picker-cell-range-end .ant-picker-cell-inner{background:var(--gradient-primary-1)!important;color:var(--color-primary-7)!important;border-radius:50%!important;}',
        '.ant-picker-month-panel .ant-picker-cell-selected .ant-picker-cell-inner,.ant-picker-year-panel .ant-picker-cell-selected .ant-picker-cell-inner,.ant-picker-decade-panel .ant-picker-cell-selected .ant-picker-cell-inner{border-radius:16px!important;}',
        '.ant-picker-week-panel-row td::before,.ant-picker-week-panel-row .ant-picker-cell::before{background:transparent!important;}',
        '.ant-picker-week-panel-row:hover{background:var(--gradient-primary-2)!important;clip-path:inset(0 round 64px);}',
        '.ant-picker-week-panel-row:hover td{background:transparent!important;}',
        '.ant-picker-week-panel-row:hover .ant-picker-cell-inner{color:var(--color-primary-8)!important;background:transparent!important;}',
        '.ant-picker-week-panel-row-selected,.ant-picker-week-panel-row-selected:hover{background:var(--gradient-primary-1)!important;clip-path:inset(0 round 64px);}',
        '.ant-picker-week-panel-row-selected td,.ant-picker-week-panel-row-selected:hover td{background:transparent!important;}',
        '.ant-picker-week-panel .ant-picker-cell-inner:hover{background:transparent!important;}',
        '.ant-picker-week-panel-row-selected .ant-picker-cell .ant-picker-cell-inner{color:var(--color-primary-8)!important;background:transparent!important;}',
        '.ant-picker-cell-in-range,.ant-picker-cell-range-hover,.ant-picker-cell-range-hover-start,.ant-picker-cell-range-hover-end{background:transparent!important;}',
        '.ant-picker-cell-in-range .ant-picker-cell-inner,.ant-picker-cell-range-hover .ant-picker-cell-inner{background:transparent!important;}',
        '.ant-picker-cell-in-range .ant-picker-cell-inner::before,.ant-picker-cell-in-view.ant-picker-cell-in-range::before{background:var(--color-primary-1)!important;}',
        '.ant-picker-today-btn,.ant-picker-now-btn{color:var(--color-primary-6)!important;}',
        '.ant-picker-today-btn:hover,.ant-picker-now-btn:hover{color:var(--color-primary-5)!important;}',
        'body .ant-table-row-selected>td{background:var(--color-primary-1)!important;}',
        'body .ant-table-row-selected>td.ant-table-cell-fix-start,body .ant-table-row-selected>td.ant-table-cell-fix-end{background:var(--color-primary-1)!important;}',
        'body .ant-table-row:hover>td.ant-table-cell-fix-start,body .ant-table-row:hover>td.ant-table-cell-fix-end{background:var(--neutral-bg-lighter)!important;}',
        'body .ant-table-row-selected:hover>td{background:var(--color-primary-2)!important;}',
        'body .ant-table-row-selected:hover>td.ant-table-cell-fix-start,body .ant-table-row-selected:hover>td.ant-table-cell-fix-end{background:var(--color-primary-2)!important;}',
        '.ant-timeline .ant-timeline-item-icon{border-color:var(--ant-cmp-steps-item-icon-dot-color,var(--color-primary-6))!important;background:transparent!important;}',
        '.ant-timeline .ant-timeline-item-icon .ant-steps-icon{color:var(--ant-cmp-steps-item-icon-dot-color,var(--color-primary-6))!important;}',
        '.ant-tabs-nav{margin-bottom:16px!important;}',
        '.ant-tag .anticon{margin-inline-start:0!important;margin-inline-end:0!important;}',
        '.ant-tag .anticon+span{margin-inline-start:0!important;}'
      ].join('\n');
      document.head.appendChild(s);

      /* ── Tag 可点击 hover 事件绑定 ── */
      var HOVER_LINE = { '': 'rgba(0,0,0,0.04)', 'ant-tag-success': '#e1faf2', 'ant-tag-error': '#fff3f0', 'ant-tag-warning': '#fff8f0', 'ant-tag-gold': '#fffbe6', 'ant-tag-processing': '#eff8ff', 'ant-tag-blue': '#eff8ff', 'ant-tag-cyan': '#e6fffb', 'ant-tag-magenta': '#fff0f6', 'ant-tag-purple': '#f9f0ff' };
      var HOVER_FILLED = { '': 'rgba(0,0,0,0.15)', 'ant-tag-success': '#98edd4', 'ant-tag-error': '#ffeae6', 'ant-tag-warning': '#ffe4c9', 'ant-tag-gold': '#fff1b8', 'ant-tag-processing': '#d6ecff', 'ant-tag-blue': '#d6ecff', 'ant-tag-cyan': '#b5f5ec', 'ant-tag-magenta': '#ffd6e7', 'ant-tag-purple': '#efdbff' };
      var hoverRules = [];
      var hoverId = 0;
      document.querySelectorAll('.tag-clickable').forEach(function (tag) {
        var filled = tag.classList.contains('tag-filled');
        var colorCls = Array.from(tag.classList).find(function (c) { return c.startsWith('ant-tag-') && c !== 'ant-tag-filled'; }) || '';
        var map = filled ? HOVER_FILLED : HOVER_LINE;
        var hoverBg = map[colorCls] || map[''];
        var id = '__th' + (hoverId++);
        tag.setAttribute('data-hid', id);
        hoverRules.push('.ant-tag[data-hid="' + id + '"].tag-hovering{background:' + hoverBg + '!important;}');
        tag.addEventListener('mouseenter', function () { tag.classList.add('tag-hovering'); });
        tag.addEventListener('mouseleave', function () { tag.classList.remove('tag-hovering'); });
      });
      var hoverStyle = document.createElement('style');
      hoverStyle.textContent = hoverRules.join('\n');
      document.head.appendChild(hoverStyle);
    }, 300);
  </script>
```

## 主题配置 + 工具函数 `<script type="text/babel">`

```html
  <script type="text/babel">
    // ========== @nfjj 金色主题 Token ==========
    const GOLD = {
      primary1:'#fffae6', primary2:'#ffeeb5', primary4:'#f0c45d',
      primary5:'#e3a934', primary6:'#d68e10', primary7:'#b06b04',
    };
    const oulaLocale = window.oulaZhCN;
    const oulaEmpty = component => React.createElement(antd.Empty, {
      image: './vendor/empty-svg/' + (component === 'Select' || component === 'Cascader' ? 'search.svg' : 'data.svg'),
      description: component === 'Select' || component === 'Cascader' ? '暂无搜索结果' : '暂无数据'
    });
    dayjs.locale('zh-cn');
    // 应用入口使用 <ConfigProvider theme={antdTheme} locale={oulaLocale} renderEmpty={oulaEmpty}><antd.App>…</antd.App></ConfigProvider>。
    const antdTheme = {
      cssVar: true,
      token: {
        fontFamily: getComputedStyle(document.documentElement).getPropertyValue('--oula-font-family').trim(),
        colorPrimary: GOLD.primary6, colorSuccess: '#00b99a', colorWarning: '#f77224',
        colorError: '#f54940', colorInfo: '#296CD1', borderRadius: 4, controlHeight: 32,
      },
      components: {
        Button: { primaryShadow: 'none', colorPrimaryHover: GOLD.primary5, colorPrimaryActive: GOLD.primary7 },
        Table:  { headerBg: '#fafafa', rowSelectedBg: GOLD.primary1 },
        Card:   { borderRadiusLG: 8 },
      },
    };

    // ========== useCountUp 关键数字滚动入场（easeOutCubic） ==========
    function useCountUp(target, options) {
      const { duration = 800, decimals = 0 } = options || {};
      const [val, setVal] = React.useState(0);
      React.useEffect(() => {
        let raf, startTime = null;
        const to = Number(target) || 0;
        const step = (ts) => {
          if (startTime === null) startTime = ts;
          const p = Math.min((ts - startTime) / duration, 1);
          setVal(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(step); else setVal(to);
        };
        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
      }, [target, duration]);
      const f = Math.pow(10, decimals); return Math.round(val * f) / f;
    }
    // 涨跌色工具：仅看正负（≥0 红涨 / <0 绿跌）
    // 用于 stat-card 类名拼接：stat-card--up / stat-card--down
    function statCls(v) { return Number(v) >= 0 ? 'up' : 'down'; }

    // 相对时间工具（替代 dayjs.fromNow，无需额外插件）
    function timeAgo(ts) {
      const diff = Date.now() - new Date(ts).getTime();
      const mins = Math.floor(diff / 60000);
      if (mins < 1) return '刚刚';
      if (mins < 60) return mins + '分钟前';
      const hours = Math.floor(mins / 60);
      if (hours < 24) return hours + '小时前';
      const days = Math.floor(hours / 24);
      if (days < 30) return days + '天前';
      return dayjs(ts).format('MM-DD HH:mm');
    }

    // ========== 页面代码 ==========
  </script>
</body>
</html>
```

## 两层同步维护规则

CSS 修复分布在 2 个位置（同一文件内），修改时必须**同步更新**：

| # | 位置 | 作用 |
|---|------|------|
| 1 | `<style>` 块 | 首屏即生效的 CSS 修复 |
| 2 | `setTimeout` 块 | 300ms 后注入，对抗 CSS-in-JS 延迟 |

**验证方法**：修改后 grep 确认 `<style>` 和 `setTimeout` 中同一选择器都出现：
```bash
grep -c "ant-timeline.*ant-timeline-item-icon" template.md   # 预期 = 2
grep -c "HOVER_LINE" template.md                              # 预期 = 2（定义 + 引用）
```

## Antd v6 CSS-in-JS 已知陷阱

| # | 不能用的写法 | 正确做法 |
|---|---|---|
| 1 | CSS `:hover` 控制 Antd 组件背景色 | 用 JS `mouseenter/mouseleave` 事件 |
| 2 | `background-color` / `border-color` 长属性 | 用简写 `background` / `border` |
| 3 | `.tag-filled` 选择器 (0,2,0) | 用 `.ant-tag.tag-filled.ant-tag-*` (0,3,0) |
| 4 | `tag.style.setProperty('background', ...)` | 用 class toggle + 动态注入 `<style>` |
| 5 | 仅重置 `.anticon` margin | 同时加 `.anticon+span{margin-inline-start:0}` |
| 6 | Table 用 `fix-left`/`fix-right` | Antd v6 用 `fix-start`/`fix-end` |
| 7 | `tabBarStyle={{ marginBottom: 0 }}` | 保留默认 16px margin |

## 应用挂载

将页面示例根节点放在中文主题内，确保浮层、日期和分页继承本地化配置。

```jsx
ReactDOM.createRoot(document.getElementById("root")).render(
  <ConfigProvider theme={antdTheme} locale={oulaLocale} renderEmpty={oulaEmpty}>
    <antd.App><Application /></antd.App>
  </ConfigProvider>
);
```
