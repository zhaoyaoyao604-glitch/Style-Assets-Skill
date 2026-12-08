(function () {
  if (window.__southCascaderInteractiveLoaded) return;
  window.__southCascaderInteractiveLoaded = true;

  var STYLE_ID = "south-cascader-interactive-style";
  var DATA = [
    { key: "gd", label: "广东", children: [
      { key: "gz", label: "广州", children: [
        { key: "th", label: "天河" }, { key: "yx", label: "越秀" }
      ]},
      { key: "sz", label: "深圳", children: [
        { key: "ns", label: "南山" }, { key: "ft", label: "福田" }
      ]},
      { key: "zh", label: "珠海" }
    ]},
    { key: "gx", label: "广西", children: [
      { key: "nn", label: "南宁" }, { key: "gl", label: "桂林" }
    ]},
    { key: "hn", label: "湖南", children: [
      { key: "cs", label: "长沙" }, { key: "zz", label: "株洲" }
    ]},
    { key: "hb", label: "湖北", children: [
      { key: "wh", label: "武汉" }, { key: "yc", label: "宜昌" }
    ]},
    { key: "he", label: "河南", children: [
      { key: "zzh", label: "郑州" }, { key: "ly", label: "洛阳" }
    ]},
    { key: "hbei", label: "河北", children: [
      { key: "sjz", label: "石家庄" }, { key: "ts", label: "唐山" }
    ]}
  ];

  /* ── 注入样式（匹配 MasterGo 设计稿） ── */
  function injectStyle() {
    var old = document.getElementById(STYLE_ID);
    if (old) old.remove();
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [
      /* ── 布局 ── */
      "#cascader .sf-cascader-intro{margin:0 0 20px;color:#595959;font-size:13px;line-height:22px}",
      "#cascader .sf-cascader-block{margin:0 0 12px;padding:12px 16px;border:1px solid var(--color-border-soft,#E5E5E5);border-radius:8px;background:#fff}",
      "#cascader .sf-cascader-block-title{margin:0 0 12px;color:#595959;font-size:16px;font-weight:500}",
      "#cascader .sf-cascader-grid{display:grid;grid-template-columns:repeat(3,minmax(220px,1fr));gap:16px}",
      "#cascader .sf-cascader-demo{position:relative;min-width:0;padding:0;border:0;background:transparent;box-shadow:none}",
      "#cascader .sf-cascader-label{display:block;margin-bottom:8px;color:#595959;font-size:13px;font-weight:500}",

      /* ── 触发器 ── */
      "#cascader .sf-cascader-trigger{display:flex;align-items:center;width:200px;height:32px;padding:0 8px;background:#fff;border:1px solid var(--neutral-border,#D9D9D9);border-radius:var(--radius-inner,4px);color:#262626;font:inherit;font-size:14px;text-align:left;cursor:pointer;transition:border-color 100ms,box-shadow 100ms}",
      "#cascader .sf-cascader-trigger:hover:not(:disabled){border-color:var(--color-primary-4,#F0C45D)}",
      "#cascader .sf-cascader-trigger.is-multiple{padding-inline-start:2px}",
      "#cascader .sf-cascader-trigger:is([aria-expanded=true],:focus-visible):not(:disabled){border-color:var(--color-primary-4,#F0C45D);box-shadow:0 0 0 2px rgb(240 196 93 / 12%);outline:none}",
      "#cascader .sf-cascader-trigger:disabled{background:var(--neutral-bg-light,#F5F5F5);color:#BFBFBF;border-color:#fff;cursor:not-allowed;box-shadow:none}",
      "#cascader .sf-cascader-value{display:flex;align-items:center;gap:4px;min-width:0;flex:1;overflow:hidden;font-size:14px}",
      "#cascader .sf-cascader-placeholder{color:#BFBFBF}",
      "#cascader .sf-cascader-path{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#262626}",
      "#cascader .sf-cascader-sep{color:#BFBFBF;margin:0 2px}",

      /* ── 标签（多选，MasterGo：底var(--neutral-bg-light,#F5F5F5) 文字12px#1F2733 高24 × #595959） ── */
      "#cascader .sf-cascader-tag{display:inline-flex;align-items:center;gap:4px;max-width:88px;height:24px;padding:0 4px 0 8px;background:var(--neutral-bg-light,#F5F5F5);color:#262626;border-radius:2px;white-space:nowrap;font-size:12px}",
      "#cascader .sf-cascader-tag span{overflow:hidden;text-overflow:ellipsis}",
      "#cascader .sf-cascader-tag [data-remove]{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;padding:0;border:0;background:transparent;color:#595959;cursor:pointer;line-height:1;font-size:12px}",
      "#cascader .sf-cascader-tag [data-remove] svg{width:10px;height:10px;pointer-events:none}",
      "#cascader .sf-cascader-tag [data-remove]:hover{color:#262626}",
      "#cascader .sf-cascader-clear{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:14px;height:14px;margin-right:4px;border-radius:50%;background:#BFBFBF;color:#fff;font-size:11px;line-height:1;cursor:pointer;transition:background 100ms}",
      "#cascader .sf-cascader-clear svg{width:8px;height:8px;pointer-events:none}",
      "#cascader .sf-cascader-clear:hover{background:#929AA6;color:#fff}",
      "#cascader .sf-cascader-more{display:inline-flex;align-items:center;flex:0 0 auto;height:24px;padding:0 4px;background:var(--neutral-bg-light,#F5F5F5);color:var(--neutral-dark,#262626);border-radius:2px;white-space:nowrap;font-size:12px}",

      /* ── 箭头图标 ── */
      "#cascader .sf-cascader-arrow{width:16px;height:16px;margin-left:auto;flex:0 0 auto;color:#929AA6;transition:transform 150ms}",
      "#cascader .sf-cascader-trigger[aria-expanded=true] .sf-cascader-arrow{transform:rotate(180deg);color:#d68e10}",

      /* ── 下拉面板（top/left 由 JS 定位到触发器下方 4px） ── */
      "#cascader .sf-cascader-popup{position:absolute;z-index:50;background:#fff;border-radius:8px;box-shadow:var(--shadow-medium,0 6px 16px rgba(0,0,0,.08));overflow:hidden}",

      /* ── 搜索栏（全宽行32px + 底部分割线，匹配设计稿） ── */
      "#cascader .sf-cascader-search{display:flex;align-items:center;height:32px;padding:0 16px;gap:8px;border-bottom:1px solid color-mix(in srgb,var(--neutral-border,#D9D9D9) 50%,white)}",
      "#cascader .sf-cascader-search-icon{width:16px;height:16px;flex:0 0 auto;color:#595959}",
      "#cascader .sf-cascader-search input{width:100%;height:100%;padding:0;border:0;outline:0;background:transparent;color:#262626;font:inherit;font-size:14px}",
      "#cascader .sf-cascader-search input::placeholder{color:#BFBFBF}",
      "#cascader .sf-cascader-search:focus-within input{color:#262626}",

      /* ── 列与搜索结果共用选项尺寸和间距 ── */
      "#cascader .sf-cascader-popup{--cascader-option-height:var(--space-2xl,32px);--cascader-option-gap:var(--space-xs,4px);--cascader-menu-padding:var(--space-sm,8px)}",
      "#cascader :is(.sf-cascader-column,.sf-cascader-results){display:flex;flex-direction:column;gap:var(--cascader-option-gap);padding:var(--cascader-menu-padding) 0}",
      "#cascader .sf-cascader-columns{display:flex}",
      "#cascader .sf-cascader-column{flex:0 0 140px;width:140px;overflow-y:auto;overflow-x:hidden;border-right:1px solid color-mix(in srgb,var(--neutral-border,#D9D9D9) 50%,white)}",
      "#cascader .sf-cascader-column:last-child{border-right:0}",
      "#cascader .sf-cascader-column--empty{display:flex;align-items:center;justify-content:center}",
      "#cascader .sf-cascader-empty-hint{color:#BFBFBF;font-size:13px;user-select:none}",
      "#cascader .sf-cascader-column::-webkit-scrollbar{width:4px}",
      "#cascader .sf-cascader-column::-webkit-scrollbar-thumb{background:var(--neutral-border,#D9D9D9);border-radius:2px}",

      /* ── 选项高亮覆盖整行 ── */
      "#cascader .sf-cascader-row{display:flex;align-items:center;width:100%;height:var(--cascader-option-height);flex:none;padding:0 var(--cascader-menu-padding);border:0;background:transparent;color:#595959;font:inherit;font-size:14px;font-weight:400;line-height:22px;text-align:left;cursor:pointer;box-sizing:border-box}",
      "#cascader .sf-cascader-row-inner{display:flex;align-items:center;gap:8px;flex:1;min-width:0;height:100%;padding:0 var(--cascader-menu-padding);border-radius:4px;transition:background 80ms}",
      "#cascader .sf-cascader-row:hover .sf-cascader-row-inner{background:var(--neutral-bg-light,#F5F5F5)}",
      "#cascader .sf-cascader-row.is-active{color:#262626;font-weight:500}",
      "#cascader .sf-cascader-row:is(.is-active,.is-selected) .sf-cascader-row-inner{background:var(--color-primary-1,#FFFAE6);color:var(--color-primary-8,#8A4E00)}",
      "#cascader .sf-cascader-row.is-path,#cascader .sf-cascader-row.is-selected{color:#262626}",
      "#cascader .sf-cascader-row-text{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",

      /* ── 右侧箭头（有子级） ── */
      "#cascader .sf-cascader-next{width:16px;height:16px;flex:0 0 auto;color:#595959}",

      /* ── 多选勾选框（14×14 圆角2 描边1px var(--neutral-border,#D9D9D9)，选中/半选 #d68e10） ── */
      "#cascader .sf-cascader-check{position:relative;width:14px;height:14px;flex:0 0 auto;border:1px solid var(--neutral-border,#D9D9D9);border-radius:2px;background:#fff;flex-shrink:0}",
      "#cascader .sf-cascader-check.is-checked,#cascader .sf-cascader-check.is-half{background:var(--gradient-primary-1,linear-gradient(135deg,#F9DF9C,#EBC07B));border-color:transparent}",
      "#cascader .sf-cascader-check.is-checked:after{content:'';position:absolute;left:3.5px;top:0.5px;width:4px;height:8px;border:solid var(--color-primary-8,#8A4E00);border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}",
      "#cascader .sf-cascader-check.is-half:after{content:'';position:absolute;left:2px;top:5px;width:8px;height:2px;background:var(--color-primary-8,#8A4E00);border-radius:1px}",

      "#cascader .sf-cascader-row:active .sf-cascader-row-inner,#cascader .sf-cascader-selectall:active{background:var(--neutral-border-light,#E5E5E5)}",
      /* ── 搜索结果 ── */
      "#cascader .sf-cascader-results{box-sizing:border-box;max-height:calc(6 * var(--cascader-option-height) + 5 * var(--cascader-option-gap) + 2 * var(--cascader-menu-padding));overflow:auto}",
      "#cascader .sf-cascader-empty{padding:24px 12px;color:#929AA6;text-align:center;font-size:13px}",

      /* ── 底部全选栏（多选，MasterGo：分割线#EBEDF0 + 复选框全选行） ── */
      "#cascader .sf-cascader-footer{display:flex;flex-direction:column;gap:8px;padding:0 8px 8px}",
      "#cascader .sf-cascader-divider{height:1px;background:#F5F6F8;flex:0 0 auto}",
      "#cascader .sf-cascader-selectall{display:flex;align-items:center;gap:8px;height:var(--cascader-option-height);padding:0 var(--cascader-menu-padding);border:0;border-radius:4px;background:transparent;color:#595959;font:inherit;font-size:14px;line-height:22px;text-align:left;cursor:pointer;transition:background 80ms}",
      "#cascader .sf-cascader-selectall:hover{background:var(--neutral-bg-light,#F5F5F5)}",
      "#cascader .sf-cascader-count{margin-left:auto;flex:0 0 auto;color:#929AA6;font-size:12px}",

      /* ── 响应式 ── */
      "@media(max-width:1100px){#cascader .sf-cascader-grid{grid-template-columns:1fr 1fr}}",
      "@media(max-width:720px){#cascader .sf-cascader-grid{grid-template-columns:1fr}}"
    ].join("");
    document.head.appendChild(style);
  }

  /* ── 工具函数 ── */
  function walk(nodes, prefix, out) {
    nodes.forEach(function (node) {
      var path = prefix.concat(node);
      if (node.children && node.children.length) walk(node.children, path, out);
      else out.push({ key: node.key, label: node.label, path: path });
    });
    return out;
  }

  var LEAVES = walk(DATA, [], []);

  function descendants(node) {
    if (!node.children || !node.children.length) return [node.key];
    return node.children.reduce(function (keys, child) {
      return keys.concat(descendants(child));
    }, []);
  }

  function findPath(key) {
    var leaf = LEAVES.filter(function (item) { return item.key === key; })[0];
    return leaf ? leaf.path : [];
  }

  /* 在整棵树中查找节点（含非叶子） */
  function findNode(nodes, key) {
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].key === key) return nodes[i];
      if (nodes[i].children) {
        var hit = findNode(nodes[i].children, key);
        if (hit) return hit;
      }
    }
    return null;
  }

  /* 从 key 数组解析为节点路径（支持非叶子节点） */
  function resolvePathKeys(keys) {
    var result = [];
    var nodes = DATA;
    for (var i = 0; i < keys.length; i++) {
      var found = null;
      for (var j = 0; j < nodes.length; j++) {
        if (nodes[j].key === keys[i]) { found = nodes[j]; break; }
      }
      if (!found) break;
      result.push({ key: found.key, label: found.label });
      nodes = found.children || [];
    }
    return result;
  }

  /* ── SVG 图标 ── */
  /* 关闭图标：引用组件库图标库的 #hiui-alert-close symbol，颜色跟随 currentColor */
  function closeIcon() {
    return '<svg viewBox="0 0 1045 1024" fill="currentColor" aria-hidden="true"><use href="#hiui-alert-close"/></svg>';
  }

  function icon(name) {
    if (name === "down") {
      return '<svg class="sf-cascader-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6.25 8 10l4-3.75" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }
    if (name === "search") {
      return '<svg class="sf-cascader-search-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M9.486 10.311A5.25 5.25 0 1 0 6.417 11.375a5.22 5.22 0 0 0 3.07-.991l2.058 2.059a.625.625 0 0 0 .884-.884l-2.059-2.058ZM2.625 6.417a3.792 3.792 0 1 1 3.792 3.791A3.796 3.796 0 0 1 2.625 6.417Z" fill="currentColor"/></svg>';
    }
    return '<svg class="sf-cascader-next" viewBox="0 0 16 16" aria-hidden="true"><path d="m6.25 4 3.75 4-3.75 4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  var INSTANCES = [];

  function closeOthers(current) {
    INSTANCES.forEach(function (instance) {
      if (instance !== current && instance.state.open) {
        instance.state.open = false;
        instance.render();
      }
    });
  }

  /* ── Cascader 构造函数 ── */
  function Cascader(host, options) {
    this.host = host;
    this.options = options;
    /* 多选时将初始 key 展开为叶子 key，统一选中模型 */
    var initial = options.initial || [];
    if (options.multiple) {
      initial = initial.reduce(function (keys, key) {
        var node = findNode(DATA, key);
        return keys.concat(node ? descendants(node) : [key]);
      }, []);
    }
    this.state = {
      open: false,
      path: [],
      selected: new Set(initial),
      committed: new Set(initial),
      query: ""
    };
    INSTANCES.push(this);
    this.render();
  }

  /* 动态生成列数据 */
  Cascader.prototype.columns = function () {
    var columns = [DATA];
    var nodes = DATA;
    for (var i = 0; i < this.state.path.length; i += 1) {
      var node = nodes.filter(function (item) { return item.key === this.state.path[i]; }, this)[0];
      if (!node || !node.children) break;
      nodes = node.children;
      columns.push(nodes);
      if (columns.length >= this.options.levels) break;
    }
    return columns;
  };

  /* 打开面板时的默认展开路径：优先回显已选项，否则展开首个分支，保证各列均有数据 */
  Cascader.prototype.defaultPath = function () {
    var first = Array.from(this.state.committed)[0];
    if (first) {
      var pathNodes = findPath(first);
      if (!pathNodes.length && this.state.path.length) return this.state.path;
      if (pathNodes.length) return pathNodes.map(function (node) { return node.key; });
    }
    var keys = [];
    var nodes = DATA;
    while (keys.length < this.options.levels - 1 && nodes.length && nodes[0].children && nodes[0].children.length) {
      keys.push(nodes[0].key);
      nodes = nodes[0].children;
    }
    return keys;
  };

  /* 多选：节点选中状态 */
  Cascader.prototype.selectionStatus = function (node) {
    var keys = descendants(node);
    var count = keys.filter(function (key) { return this.state.selected.has(key); }, this).length;
    return count === 0 ? "" : count === keys.length ? "is-checked" : "is-half";
  };

  /* 多选：将已选叶子折叠为最高层级全选节点（如 天河+越秀 → 广州） */
  Cascader.prototype.collapsedSelection = function () {
    var self = this;
    var out = [];
    (function collect(nodes) {
      nodes.forEach(function (node) {
        var keys = descendants(node);
        var count = keys.filter(function (key) { return self.state.committed.has(key); }).length;
        if (count === keys.length && keys.length > 0) out.push({ key: node.key, label: node.label });
        else if (count > 0 && node.children) collect(node.children);
      });
    })(DATA);
    return out;
  };

  /* 触发器显示值（仅路径/标签内容） */
  Cascader.prototype.triggerValue = function () {
    var selected = Array.from(this.state.committed);
    if (!selected.length) return '<span class="sf-cascader-placeholder">请选择</span>';
    if (!this.options.multiple) {
      var pathNodes = findPath(selected[0]);
      /* 如果选中节点不是叶子（如2列模式下选中城市），从 state.path 构建路径 */
      if (!pathNodes.length && this.state.path.length) {
        pathNodes = resolvePathKeys(this.state.path);
      }
      var pathHTML = pathNodes.map(function (node) { return node.label; }).join('<span class="sf-cascader-sep">/</span>');
      return '<span class="sf-cascader-path">' + pathHTML + '</span>';
    }
    /* 多选：折叠后最多展2个标签 + “+N”胶囊（MasterGo：多选数值超出） */
    var collapsed = this.collapsedSelection();
    var shown = collapsed.slice(0, 2);
    var tags = shown.map(function (item) {
      return '<span class="sf-cascader-tag"><span>' + item.label + '</span><span role="button" tabindex="0" data-remove="' + item.key + '" aria-label="删除' + item.label + '">' + closeIcon() + '</span></span>';
    }).join("");
    var more = collapsed.length > 2 ? '<span class="sf-cascader-more">+' + (collapsed.length - 2) + '</span>' : "";
    return tags + more;
  };

  /* 是否显示清除按钮 */
  Cascader.prototype.showClear = function () {
    return this.state.committed.size > 0;
  };

  /* 渲染单行选项（内层 24px 圆角4 容器承载悬停/选中背景，匹配设计稿） */
  Cascader.prototype.renderRow = function (node, columnIndex) {
    var onPath = this.state.path[columnIndex] === node.key;
    var check = "";
    var stateClass = "";
    if (this.options.multiple) {
      var status = this.selectionStatus(node);
      check = '<span class="sf-cascader-check ' + status + '" data-check="' + node.key + '"></span>';
      /* 多选：路径项/已选项文字加深，不用蓝底（MasterGo 多选选中态） */
      if (onPath) stateClass = " is-path";
      else if (status === "is-checked") stateClass = " is-selected";
    } else if (onPath) {
      stateClass = " is-active";
    }
    var atMaxLevel = (columnIndex + 1) >= this.options.levels;
    var showArrow = node.children && !atMaxLevel;
    return '<button class="sf-cascader-row' + stateClass + '" type="button" data-key="' + node.key + '" data-column="' + columnIndex + '">' +
      '<span class="sf-cascader-row-inner">' + check + '<span class="sf-cascader-row-text">' + node.label + '</span>' +
      (showArrow ? icon("next") : "") + '</span></button>';
  };

  /* 渲染下拉面板 */
  Cascader.prototype.popup = function () {
    if (!this.state.open) return "";
    var self = this;
    var search = this.options.search ? '<label class="sf-cascader-search">' + icon("search") + '<input type="text" value="' + this.state.query.replace(/"/g, "&quot;") + '" placeholder="搜索" aria-label="搜索级联选项"></label>' : "";
    var body;
    if (this.options.search && this.state.query.trim()) {
      var query = this.state.query.trim().toLowerCase();
      var matches = LEAVES.filter(function (leaf) {
        return leaf.path.map(function (node) { return node.label; }).join("/").toLowerCase().indexOf(query) >= 0;
      });
      body = '<div class="sf-cascader-results">' + (matches.length ? matches.map(function (leaf) {
        var checked = self.state.selected.has(leaf.key);
        var check = self.options.multiple ? '<span class="sf-cascader-check ' + (checked ? "is-checked" : "") + '"></span>' : "";
        return '<button class="sf-cascader-row' + (checked ? " is-selected" : "") + '" type="button" data-result="' + leaf.key + '"><span class="sf-cascader-row-inner">' + check +
          '<span class="sf-cascader-row-text">' + leaf.path.map(function (node) { return node.label; }).join(" / ") + '</span></span></button>';
      }).join("") : '<div class="sf-cascader-empty">暂无匹配结果</div>') + '</div>';
    } else {
      var cols = this.columns();
      var maxLevels = this.options.levels;
      /* 始终渲染最大列数，空列显示占位提示 */
      var columnHTML = "";
      for (var ci = 0; ci < maxLevels; ci++) {
        if (ci < cols.length) {
          columnHTML += '<div class="sf-cascader-column">' + cols[ci].map(function (node) { return self.renderRow(node, ci); }).join("") + '</div>';
        } else {
          columnHTML += '<div class="sf-cascader-column sf-cascader-column--empty"><span class="sf-cascader-empty-hint">请选择</span></div>';
        }
      }
      body = '<div class="sf-cascader-columns">' + columnHTML + '</div>';
    }
    var footer = "";
    if (this.options.multiple) {
      /* MasterGo：面板底部为分割线 + 复选框式全选行；右侧实时展示已选数量 */
      var total = LEAVES.length;
      var count = LEAVES.filter(function (leaf) { return this.state.selected.has(leaf.key); }, this).length;
      var allState = count === 0 ? "" : count === total ? "is-checked" : "is-half";
      footer = '<div class="sf-cascader-footer"><div class="sf-cascader-divider"></div>' +
        '<button class="sf-cascader-selectall" type="button" data-all="1">' +
        '<span class="sf-cascader-check ' + allState + '"></span><span>全选</span>' +
        '<span class="sf-cascader-count">已选 ' + count + '/' + total + '</span></button></div>';
    }
    /* 面板宽度始终 = 最大列数 × 140px */
    var panelWidth = this.options.levels * 140;
    return '<div class="sf-cascader-popup" role="dialog" style="width:' + panelWidth + 'px" aria-label="' + this.options.label + '下拉面板">' + search + body + footer + '</div>';
  };

  /* 渲染整个组件（清空按钮与箭头必须位于触发器内部；不可用 button 嵌套 button，否则会被 HTML 解析器拆出选择框） */
  Cascader.prototype.render = function () {
    var clearBtn = this.showClear() ? '<span class="sf-cascader-clear" role="button" tabindex="0" aria-label="清空">' + closeIcon() + '</span>' : '';
    this.host.innerHTML = '<span class="sf-cascader-label">' + this.options.label + '</span>' +
      '<button class="sf-cascader-trigger' + (this.options.multiple ? ' is-multiple' : '') + '" type="button" aria-haspopup="dialog" aria-expanded="' + this.state.open + '"' + (this.options.disabled ? " disabled" : "") + '>' +
      '<span class="sf-cascader-value">' + this.triggerValue() + '</span>' + clearBtn + icon("down") + '</button>' + this.popup();
    /* 面板定位：触发器下方 4px（面板相对 demo 容器绝对定位，不能用 100% 否则会算上容器内边距） */
    var popupEl = this.host.querySelector(".sf-cascader-popup");
    if (popupEl) {
      var triggerEl = this.host.querySelector(".sf-cascader-trigger");
      popupEl.style.top = (triggerEl.offsetTop + triggerEl.offsetHeight + 4) + "px";
      popupEl.style.left = triggerEl.offsetLeft + "px";
    }
    this.bind();
  };

  /* 绑定事件 */
  Cascader.prototype.bind = function () {
    var self = this;
    var trigger = this.host.querySelector(".sf-cascader-trigger");
    if (trigger) trigger.addEventListener("click", function (event) {
      if (event.target.closest(".sf-cascader-clear") || event.target.closest("[data-remove]")) return;
      closeOthers(self);
      self.state.open = !self.state.open;
      if (self.state.open) {
        self.state.selected = new Set(self.state.committed);
        self.state.path = self.defaultPath();
      }
      self.render();
    });

    /* 标签删除（折叠标签可能是非叶子节点，需移除其全部叶子） */
    this.host.querySelectorAll("[data-remove]").forEach(function (button) {
      var doRemove = function (event) {
        event.stopPropagation();
        var node = findNode(DATA, button.getAttribute("data-remove"));
        var keys = node ? descendants(node) : [button.getAttribute("data-remove")];
        keys.forEach(function (key) { self.state.committed.delete(key); });
        self.state.selected = new Set(self.state.committed);
        self.render();
      };
      button.addEventListener("click", doRemove);
      button.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") doRemove(event);
      });
    });

    /* 清空按钮 */
    var clear = this.host.querySelector(".sf-cascader-clear");
    if (clear) {
      var doClear = function (event) {
        event.stopPropagation();
        self.state.selected.clear();
        self.state.committed.clear();
        self.state.path = [];
        self.state.query = "";
        self.render();
      };
      clear.addEventListener("click", doClear);
      clear.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") doClear(event);
      });
    }

    /* 搜索输入 */
    var search = this.host.querySelector(".sf-cascader-search input");
    if (search) {
      search.addEventListener("input", function () {
        self.state.query = search.value;
        self.render();
        var next = self.host.querySelector(".sf-cascader-search input");
        if (next) {
          next.focus();
          next.setSelectionRange(next.value.length, next.value.length);
        }
      });
      setTimeout(function () { if (self.state.open && search) search.focus(); }, 0);
    }

    /* 选项点击 */
    this.host.querySelectorAll(".sf-cascader-row[data-key]").forEach(function (row) {
      row.addEventListener("click", function (event) {
        var columnIndex = Number(row.getAttribute("data-column"));
        var key = row.getAttribute("data-key");
        var column = self.columns()[columnIndex] || [];
        var node = column.filter(function (item) { return item.key === key; })[0];
        if (!node) return;
        /* 多选模式下点击勾选框 */
        if (self.options.multiple && event.target.closest("[data-check]")) {
          self.toggleNode(node);
          return;
        }
        /* 更新路径 */
        self.state.path = self.state.path.slice(0, columnIndex).concat(key);
        var isLeaf = !node.children || !node.children.length;
        var atMaxLevel = (columnIndex + 1) >= self.options.levels;
        if (isLeaf || atMaxLevel) {
          /* 叶子节点或已达最大列数：选中并关闭 */
          if (self.options.multiple) {
            self.toggleNode(node);
          } else {
            self.state.selected = new Set([node.key]);
            self.state.committed = new Set([node.key]);
            self.state.open = false;
            self.state.query = "";
            self.render();
          }
        } else {
          /* 有子级：展开下一级 */
          self.render();
        }
      });
    });

    /* 搜索结果点击 */
    this.host.querySelectorAll("[data-result]").forEach(function (row) {
      row.addEventListener("click", function () {
        var key = row.getAttribute("data-result");
        if (self.options.multiple) {
          if (self.state.selected.has(key)) self.state.selected.delete(key);
          else self.state.selected.add(key);
          self.state.committed = new Set(self.state.selected);
          self.render();
          var input = self.host.querySelector(".sf-cascader-search input");
          if (input) input.focus();
        } else {
          self.state.selected = new Set([key]);
          self.state.committed = new Set([key]);
          self.state.open = false;
          self.state.query = "";
          self.render();
        }
      });
    });

    /* 全选（复选框行：未满选→全选，已满选→取消全选） */
    var all = this.host.querySelector("[data-all]");
    if (all) all.addEventListener("click", function () {
      var allSelected = LEAVES.every(function (leaf) { return self.state.selected.has(leaf.key); });
      self.state.selected = allSelected ? new Set() : new Set(LEAVES.map(function (leaf) { return leaf.key; }));
      self.state.committed = new Set(self.state.selected);
      self.render();
    });
  };

  /* 切换节点选中（勾选即生效，标签实时同步） */
  Cascader.prototype.toggleNode = function (node) {
    var keys = descendants(node);
    var allSelected = keys.every(function (key) { return this.state.selected.has(key); }, this);
    keys.forEach(function (key) {
      if (allSelected) this.state.selected.delete(key);
      else this.state.selected.add(key);
    }, this);
    this.state.committed = new Set(this.state.selected);
    this.render();
  };

  /* 创建 Demo 实例 */
  function createDemo(label, options) {
    var host = document.createElement("div");
    host.className = "sf-cascader-demo";
    var inst = new Cascader(host, Object.assign({ label: label, levels: 2, multiple: false, search: false, disabled: false }, options));
    host.__cascaderInstance = inst;
    return host;
  }

  /* 构建页面 */
  function build() {
    var section = document.getElementById("cascader");
    if (!section) return;
    injectStyle();
    var heading = section.querySelector("h1,h2,.ds-section-title");
    var headingHTML = heading ? heading.outerHTML : '<h2>级联选择器 Cascader</h2>';
    section.innerHTML = headingHTML +
      '<p class="sf-cascader-intro">选项数量较多或存在层级关系时使用。触发器与对应下拉面板组成一个独立交互单元，支持单选、多选、搜索、清空、全选与半选状态。</p>' +
      '<div class="sf-cascader-block"><h3 class="sf-cascader-block-title">单选模式</h3><div class="sf-cascader-grid" data-single-grid></div></div>' +
      '<div class="sf-cascader-block"><h3 class="sf-cascader-block-title">多选模式</h3><div class="sf-cascader-grid" data-multiple-grid></div></div>';

    var single = section.querySelector("[data-single-grid]");
    single.appendChild(createDemo("基础 · 2列", { levels: 2 }));
    single.appendChild(createDemo("路径选择 · 3列", { levels: 3, initial: ["ns"] }));
    single.appendChild(createDemo("可搜索 · 2列", { levels: 2, search: true }));
    single.appendChild(createDemo("可搜索 · 3列", { levels: 3, search: true }));

    var multiple = section.querySelector("[data-multiple-grid]");
    multiple.appendChild(createDemo("多选 · 2列", { levels: 2, multiple: true, initial: ["gz", "sz"] }));
    multiple.appendChild(createDemo("多选 · 3列", { levels: 3, multiple: true, initial: ["ns", "ft", "zh", "nn"] }));
    multiple.appendChild(createDemo("多选搜索", { levels: 3, multiple: true, search: true, initial: ["ns", "ft"] }));
    multiple.appendChild(createDemo("禁用", { disabled: true }));
  }

  /* 全局：点击外部关闭（render 重建后原目标已脱离文档，需忽略，否则勾选会误关面板） */
  document.addEventListener("click", function (event) {
    if (!event.target.isConnected) return;
    INSTANCES.forEach(function (instance) {
      if (instance.state.open && !instance.host.contains(event.target)) {
        instance.state.open = false;
        instance.state.selected = new Set(instance.state.committed);
        instance.render();
      }
    });
  });

  /* 全局：ESC 关闭 */
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    INSTANCES.forEach(function (instance) {
      if (instance.state.open) {
        instance.state.open = false;
        instance.state.selected = new Set(instance.state.committed);
        instance.render();
      }
    });
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
