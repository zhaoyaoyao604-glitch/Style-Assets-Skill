(function () {
  "use strict";

  var tree = [
    {
      id: "gd",
      label: "广东",
      children: [
        { id: "gz", label: "广州", children: [{ id: "th", label: "天河" }, { id: "yx", label: "越秀" }, { id: "py", label: "番禺" }] },
        { id: "sz", label: "深圳", children: [{ id: "ns", label: "南山" }, { id: "ft", label: "福田" }, { id: "lg", label: "龙岗" }] },
        { id: "zh", label: "珠海", children: [{ id: "xzw", label: "香洲" }, { id: "dm", label: "斗门" }] }
      ]
    },
    {
      id: "gx",
      label: "广西",
      children: [
        { id: "nn", label: "南宁", children: [{ id: "qxx", label: "青秀" }, { id: "jx", label: "江南" }] },
        { id: "gl", label: "桂林", children: [{ id: "xxq", label: "象山" }, { id: "qx", label: "七星" }] }
      ]
    },
    {
      id: "hn",
      label: "湖南",
      children: [
        { id: "cs", label: "长沙", children: [{ id: "yl", label: "岳麓" }, { id: "yh", label: "雨花" }] },
        { id: "zz", label: "株洲", children: [{ id: "ht", label: "荷塘" }, { id: "sl", label: "石峰" }] }
      ]
    },
    {
      id: "hb",
      label: "湖北",
      children: [
        { id: "wh", label: "武汉", children: [{ id: "wc", label: "武昌" }, { id: "hk", label: "汉口" }] },
        { id: "yc", label: "宜昌", children: [{ id: "xla", label: "西陵" }, { id: "wjg", label: "伍家岗" }] }
      ]
    },
    {
      id: "hen",
      label: "河南",
      children: [{ id: "zzh", label: "郑州", children: [{ id: "jsh", label: "金水" }, { id: "eq", label: "二七" }] }]
    },
    {
      id: "disabled",
      label: "暂不可选",
      disabled: true,
      children: [{ id: "disabled-child", label: "禁用选项", disabled: true }]
    }
  ];

  var instances = [];

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function flatten(nodes, parents, output) {
    parents = parents || [];
    output = output || [];
    nodes.forEach(function (node) {
      var path = parents.concat(node);
      if (node.children && node.children.length) flatten(node.children, path, output);
      else output.push({ key: path.map(function (item) { return item.id; }).join("/"), path: path, disabled: path.some(function (item) { return item.disabled; }) });
    });
    return output;
  }

  var leaves = flatten(tree);

  function findNode(nodes, id) {
    for (var i = 0; i < nodes.length; i += 1) {
      if (nodes[i].id === id) return nodes[i];
      if (nodes[i].children) {
        var nested = findNode(nodes[i].children, id);
        if (nested) return nested;
      }
    }
    return null;
  }

  function leafKeys(node) {
    if (!node.children || !node.children.length) return node.disabled ? [] : [node.id];
    return flatten(node.children).filter(function (item) { return !item.disabled; }).map(function (item) {
      return item.path[item.path.length - 1].id;
    });
  }

  function Cascader(root, options) {
    this.root = root;
    this.options = options;
    this.open = false;
    this.path = [];
    this.selectedPath = options.value || [];
    this.checked = new Set(options.checked || []);
    this.query = "";
    this.render();
    instances.push(this);
  }

  Cascader.prototype.close = function () {
    if (!this.open) return;
    this.open = false;
    this.query = "";
    this.render();
  };

  Cascader.prototype.columns = function () {
    var columns = [tree];
    var nodes = tree;
    for (var i = 0; i < this.path.length; i += 1) {
      var current = nodes.filter(function (node) { return node.id === this.path[i]; }, this)[0];
      if (!current || !current.children) break;
      columns.push(current.children);
      nodes = current.children;
      if (columns.length >= this.options.levels) break;
    }
    return columns;
  };

  Cascader.prototype.pathLabel = function (ids) {
    return ids.map(function (id) {
      var node = findNode(tree, id);
      return node ? node.label : "";
    }).filter(Boolean).join(" / ");
  };

  Cascader.prototype.selectedLeaves = function () {
    var self = this;
    return leaves.filter(function (item) {
      return self.checked.has(item.path[item.path.length - 1].id);
    });
  };

  Cascader.prototype.triggerHtml = function () {
    var disabled = this.options.disabled;
    var classes = "sf-cascader-trigger" + (this.open ? " is-open" : "");
    var content = "";
    if (this.options.multiple) {
      var selected = this.selectedLeaves();
      if (!selected.length) {
        content = '<span class="sf-cascader-placeholder">请选择</span>';
      } else {
        content = '<span class="sf-cascader-chips">' + selected.slice(0, 2).map(function (item) {
          var id = item.path[item.path.length - 1].id;
          return '<span class="sf-cascader-chip"><span class="sf-cascader-chip-text">' +
            escapeHtml(item.path.map(function (node) { return node.label; }).join(" / ")) +
            '</span><button type="button" class="sf-cascader-chip-remove" data-action="remove" data-id="' + id + '" aria-label="删除">×</button></span>';
        }).join("") + "</span>";
        if (selected.length > 2) content += '<span class="sf-cascader-more">+' + (selected.length - 2) + "</span>";
        content += '<button type="button" class="sf-cascader-clear" data-action="clear" aria-label="清空">×</button>';
      }
    } else if (this.selectedPath.length) {
      content = '<span class="sf-cascader-value">' + escapeHtml(this.pathLabel(this.selectedPath)) + "</span>" +
        '<button type="button" class="sf-cascader-clear" data-action="clear" aria-label="清空">×</button>';
    } else {
      content = '<span class="sf-cascader-placeholder">请选择</span>';
    }
    return '<button type="button" class="' + classes + '" data-action="trigger" aria-haspopup="listbox" aria-expanded="' + this.open + '"' +
      (disabled ? " disabled" : "") + ">" + content + '<span class="sf-cascader-caret" aria-hidden="true"></span></button>';
  };

  Cascader.prototype.checkboxState = function (node) {
    var keys = leafKeys(node);
    var checkedCount = keys.filter(function (key) { return this.checked.has(key); }, this).length;
    return {
      checked: keys.length > 0 && checkedCount === keys.length,
      partial: checkedCount > 0 && checkedCount < keys.length
    };
  };

  Cascader.prototype.optionHtml = function (node, columnIndex) {
    var active = this.path[columnIndex] === node.id;
    var selected = !this.options.multiple && this.selectedPath.indexOf(node.id) !== -1;
    var classes = "sf-cascader-option" + (active ? " is-active" : "") + (selected ? " is-selected" : "") + (node.disabled ? " is-disabled" : "");
    var check = "";
    if (this.options.multiple) {
      var state = this.checkboxState(node);
      check = '<span class="sf-cascader-check' + (state.checked ? " is-checked" : "") + (state.partial ? " is-partial" : "") +
        '" data-action="check" data-id="' + node.id + '" aria-hidden="true"></span>';
    }
    return '<div class="' + classes + '" data-action="node" data-id="' + node.id + '" data-column="' + columnIndex + '">' +
      check + '<span class="sf-cascader-option-label">' + escapeHtml(node.label) + "</span>" +
      (node.children && node.children.length ? '<span class="sf-cascader-arrow" aria-hidden="true"></span>' : "") + "</div>";
  };

  Cascader.prototype.panelHtml = function () {
    if (!this.open) return "";
    var self = this;
    var search = this.options.searchable ? '<div class="sf-cascader-search"><input type="text" data-action="search" value="' +
      escapeHtml(this.query) + '" placeholder="搜索选项" autocomplete="off"></div>' : "";
    var body = "";
    if (this.query.trim()) {
      var keyword = this.query.trim().toLowerCase();
      var results = leaves.filter(function (item) {
        return item.path.map(function (node) { return node.label; }).join(" / ").toLowerCase().indexOf(keyword) !== -1;
      });
      body = '<div class="sf-cascader-results">' + (results.length ? results.map(function (item) {
        var leaf = item.path[item.path.length - 1];
        var state = self.options.multiple ? self.checked.has(leaf.id) : self.selectedPath.join("/") === item.path.map(function (node) { return node.id; }).join("/");
        return '<div class="sf-cascader-option' + (state ? " is-selected" : "") + (item.disabled ? " is-disabled" : "") +
          '" data-action="result" data-key="' + item.key + '">' +
          (self.options.multiple ? '<span class="sf-cascader-check' + (state ? " is-checked" : "") + '"></span>' : "") +
          '<span class="sf-cascader-option-label">' + escapeHtml(item.path.map(function (node) { return node.label; }).join(" / ")) + "</span></div>";
      }).join("") : '<div class="sf-cascader-empty">暂无匹配结果</div>') + "</div>";
    } else {
      body = '<div class="sf-cascader-columns">' + this.columns().map(function (nodes, columnIndex) {
        return '<div class="sf-cascader-column">' + nodes.map(function (node) {
          return self.optionHtml(node, columnIndex);
        }).join("") + "</div>";
      }).join("") + "</div>";
    }
    var footer = "";
    if (this.options.multiple) {
      var available = leaves.filter(function (item) { return !item.disabled; });
      var all = available.length > 0 && available.every(function (item) { return self.checked.has(item.path[item.path.length - 1].id); });
      footer = '<div class="sf-cascader-footer"><button type="button" class="sf-cascader-link" data-action="all">' +
        (all ? "取消全选" : "全选") + '</button><span class="sf-cascader-count">已选 ' + this.checked.size +
        ' 项</span><button type="button" class="sf-cascader-link" data-action="clear">清空</button>' +
        '<button type="button" class="sf-cascader-confirm" data-action="confirm">确定</button></div>';
    }
    return '<div class="sf-cascader-popup" role="listbox">' + search + body + footer + "</div>";
  };

  Cascader.prototype.render = function () {
    this.root.innerHTML = '<span class="sf-cascader-label">' + escapeHtml(this.options.label) + "</span>" +
      this.triggerHtml() + this.panelHtml();
    this.bind();
  };

  Cascader.prototype.bind = function () {
    var self = this;
    this.root.onclick = function (event) {
      var target = event.target.closest("[data-action]");
      if (!target || !self.root.contains(target)) return;
      var action = target.getAttribute("data-action");
      if (action === "trigger") {
        instances.forEach(function (item) { if (item !== self) item.close(); });
        self.open = !self.open;
        self.render();
        return;
      }
      event.stopPropagation();
      if (action === "clear") {
        self.selectedPath = [];
        self.checked.clear();
        self.path = [];
        self.render();
      } else if (action === "remove") {
        self.checked.delete(target.getAttribute("data-id"));
        self.render();
      } else if (action === "node") {
        self.chooseNode(target);
      } else if (action === "check") {
        self.toggleNode(findNode(tree, target.getAttribute("data-id")));
      } else if (action === "result") {
        self.chooseResult(target.getAttribute("data-key"));
      } else if (action === "all") {
        self.toggleAll();
      } else if (action === "confirm") {
        self.close();
      }
    };
    var input = this.root.querySelector('[data-action="search"]');
    if (input) {
      input.oninput = function () {
        self.query = input.value;
        self.render();
        var next = self.root.querySelector('[data-action="search"]');
        if (next) {
          next.focus();
          next.setSelectionRange(next.value.length, next.value.length);
        }
      };
      setTimeout(function () { input.focus(); }, 0);
    }
  };

  Cascader.prototype.chooseNode = function (target) {
    var node = findNode(tree, target.getAttribute("data-id"));
    if (!node || node.disabled) return;
    var column = Number(target.getAttribute("data-column"));
    this.path = this.path.slice(0, column);
    this.path[column] = node.id;
    if (node.children && node.children.length && column + 1 < this.options.levels) {
      this.render();
      return;
    }
    if (this.options.multiple) {
      this.toggleNode(node);
    } else {
      this.selectedPath = this.path.slice();
      this.close();
    }
  };

  Cascader.prototype.toggleNode = function (node) {
    if (!node || node.disabled) return;
    var keys = leafKeys(node);
    var all = keys.length > 0 && keys.every(function (key) { return this.checked.has(key); }, this);
    keys.forEach(function (key) {
      if (all) this.checked.delete(key);
      else this.checked.add(key);
    }, this);
    this.render();
  };

  Cascader.prototype.chooseResult = function (key) {
    var result = leaves.filter(function (item) { return item.key === key; })[0];
    if (!result || result.disabled) return;
    var ids = result.path.map(function (node) { return node.id; });
    if (this.options.multiple) {
      var leafId = ids[ids.length - 1];
      if (this.checked.has(leafId)) this.checked.delete(leafId);
      else this.checked.add(leafId);
      this.render();
    } else {
      this.selectedPath = ids;
      this.path = ids.slice(0, -1);
      this.close();
    }
  };

  Cascader.prototype.toggleAll = function () {
    var self = this;
    var available = leaves.filter(function (item) { return !item.disabled; });
    var all = available.every(function (item) { return self.checked.has(item.path[item.path.length - 1].id); });
    available.forEach(function (item) {
      var id = item.path[item.path.length - 1].id;
      if (all) self.checked.delete(id);
      else self.checked.add(id);
    });
    this.render();
  };

  function mount() {
    var section = document.getElementById("cascader");
    if (!section || section.getAttribute("data-sf-live") === "true") return;
    section.setAttribute("data-sf-live", "true");
    section.innerHTML =
      '<div class="sf-cascader-live">' +
      '<h2 class="ds-section-title">级联选择器 Cascader</h2>' +
      '<p class="sf-cascader-intro">用于存在层级关系的数据选择。触发器与下拉面板组合展示；单选互斥，多选支持全选、半选、清空和搜索，禁用项不可操作。</p>' +
      '<div class="sf-cascader-group"><h3 class="sf-cascader-group-title">单选模式</h3><div class="sf-cascader-grid">' +
      '<div class="sf-cascader-demo" data-cascader="single-2"></div>' +
      '<div class="sf-cascader-demo" data-cascader="single-3"></div>' +
      '<div class="sf-cascader-demo" data-cascader="single-search"></div>' +
      '</div></div>' +
      '<div class="sf-cascader-group"><h3 class="sf-cascader-group-title">多选模式</h3><div class="sf-cascader-grid">' +
      '<div class="sf-cascader-demo" data-cascader="multi-2"></div>' +
      '<div class="sf-cascader-demo" data-cascader="multi-3"></div>' +
      '<div class="sf-cascader-demo" data-cascader="multi-search"></div>' +
      '</div></div>' +
      '<div class="sf-cascader-group"><h3 class="sf-cascader-group-title">禁用状态</h3><div class="sf-cascader-grid">' +
      '<div class="sf-cascader-demo" data-cascader="disabled"></div>' +
      '</div></div></div>';

    new Cascader(section.querySelector('[data-cascader="single-2"]'), { label: "单选 · 二级", levels: 2 });
    new Cascader(section.querySelector('[data-cascader="single-3"]'), { label: "单选 · 三级", levels: 3, value: ["gd", "sz", "ns"] });
    new Cascader(section.querySelector('[data-cascader="single-search"]'), { label: "单选 · 可搜索", levels: 3, searchable: true });
    new Cascader(section.querySelector('[data-cascader="multi-2"]'), { label: "多选 · 二级", levels: 2, multiple: true, checked: ["gz", "sz"] });
    new Cascader(section.querySelector('[data-cascader="multi-3"]'), { label: "多选 · 三级", levels: 3, multiple: true, checked: ["ns", "ft", "th"] });
    new Cascader(section.querySelector('[data-cascader="multi-search"]'), { label: "多选 · 可搜索", levels: 3, multiple: true, searchable: true });
    new Cascader(section.querySelector('[data-cascader="disabled"]'), { label: "禁用", levels: 2, disabled: true });
  }

  document.addEventListener("click", function (event) {
    instances.forEach(function (item) {
      if (item.open && !item.root.contains(event.target)) item.close();
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") instances.forEach(function (item) { item.close(); });
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
