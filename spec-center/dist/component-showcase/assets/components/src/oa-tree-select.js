(function () {
  "use strict";

  var TREE_DATA = [
    {
      id: "office",
      label: "智慧办公",
      children: [
        { id: "collaboration", label: "协同办公" },
        { id: "workflow", label: "流程中心" }
      ]
    },
    {
      id: "finance",
      label: "财务服务",
      children: [
        { id: "bank-reconciliation", label: "银企对账" },
        { id: "account-management", label: "账户管理" }
      ]
    },
    {
      id: "talent",
      label: "人才服务（禁用）",
      disabled: true,
      children: [{ id: "talent-profile", label: "人才画像", disabled: true }]
    }
  ];

  function flatten(nodes) {
    return nodes.reduce(function (result, node) {
      return result.concat(node, node.children ? flatten(node.children) : []);
    }, []);
  }

  var ALL_NODES = flatten(TREE_DATA);
  var NODE_MAP = ALL_NODES.reduce(function (map, node) {
    map[node.id] = node;
    return map;
  }, {});

  function enabledLeaves(node) {
    if (node.disabled) return [];
    if (!node.children || !node.children.length) return [node.id];
    return node.children.reduce(function (result, child) {
      return result.concat(enabledLeaves(child));
    }, []);
  }

  function createDemo(mode) {
    var root = document.createElement("div");
    root.className = "oa-tree-select";
    root.dataset.mode = mode;

    var state = {
      open: false,
      expanded: new Set(["office"]),
      singleValue: "",
      selected: new Set()
    };

    function selectionState(node) {
      var leaves = enabledLeaves(node);
      var count = leaves.filter(function (id) {
        return state.selected.has(id);
      }).length;
      return {
        checked: leaves.length > 0 && count === leaves.length,
        indeterminate: count > 0 && count < leaves.length
      };
    }

    function updateSelection(node) {
      if (node.disabled) return;
      var leaves = enabledLeaves(node);
      var current = selectionState(node);
      leaves.forEach(function (id) {
        if (current.checked) state.selected.delete(id);
        else state.selected.add(id);
      });
    }

    function renderRows(nodes, depth, holder) {
      nodes.forEach(function (node) {
        var row = document.createElement("div");
        var isLeaf = !node.children || !node.children.length;
        row.className =
          "oa-tree-row" +
          (node.disabled ? " is-disabled" : "") +
          (mode === "single" && state.singleValue === node.id ? " is-selected" : "");
        row.style.setProperty("--tree-depth", depth);

        var triangle = document.createElement("button");
        triangle.type = "button";
        triangle.className =
          "oa-tree-row__triangle" +
          (isLeaf ? " is-leaf" : "") +
          (state.expanded.has(node.id) ? " is-expanded" : "");
        triangle.setAttribute("aria-label", state.expanded.has(node.id) ? "收起" : "展开");
        triangle.addEventListener("click", function (event) {
          event.stopPropagation();
          if (isLeaf || node.disabled) return;
          if (state.expanded.has(node.id)) state.expanded.delete(node.id);
          else state.expanded.add(node.id);
          render();
        });
        row.appendChild(triangle);

        if (mode === "multiple") {
          var mark = document.createElement("span");
          var status = selectionState(node);
          mark.className =
            "oa-tree-row__checkbox" +
            (status.checked ? " is-checked" : "") +
            (status.indeterminate ? " is-indeterminate" : "");
          row.appendChild(mark);
        }

        var label = document.createElement("span");
        label.className = "oa-tree-row__label";
        label.textContent = node.label;
        label.addEventListener("click", function (event) {
          event.stopPropagation();
          if (node.disabled) return;
          if (mode === "single") {
            state.singleValue = node.id;
            state.open = false;
          } else {
            updateSelection(node);
          }
          render();
        });
        row.appendChild(label);
        holder.appendChild(row);

        if (!isLeaf && state.expanded.has(node.id)) {
          renderRows(node.children, depth + 1, holder);
        }
      });
    }

    function removeTag(id) {
      state.selected.delete(id);
      render();
    }

    function renderTrigger(trigger) {
      if (mode === "single") {
        var value = document.createElement("span");
        value.className = state.singleValue
          ? "oa-tree-select__value"
          : "oa-tree-select__placeholder";
        value.textContent = state.singleValue ? NODE_MAP[state.singleValue].label : "请选择";
        trigger.appendChild(value);
      } else if (!state.selected.size) {
        var placeholder = document.createElement("span");
        placeholder.className = "oa-tree-select__placeholder";
        placeholder.textContent = "请选择";
        trigger.appendChild(placeholder);
      } else {
        var tags = document.createElement("span");
        tags.className = "oa-tree-select__tags";
        Array.from(state.selected)
          .slice(0, 2)
          .forEach(function (id) {
            var tag = document.createElement("span");
            tag.className = "oa-tree-select__tag";
            var text = document.createElement("span");
            text.className = "oa-tree-select__tag-label";
            text.textContent = NODE_MAP[id].label;
            var remove = document.createElement("button");
            remove.type = "button";
            remove.className = "oa-tree-select__tag-remove";
            remove.setAttribute("aria-label", "删除" + NODE_MAP[id].label);
            remove.textContent = "×";
            remove.addEventListener("click", function (event) {
              event.stopPropagation();
              removeTag(id);
            });
            tag.append(text, remove);
            tags.appendChild(tag);
          });
        if (state.selected.size > 2) {
          var more = document.createElement("span");
          more.className = "oa-tree-select__tag";
          more.textContent = "+" + (state.selected.size - 2);
          tags.appendChild(more);
        }
        trigger.appendChild(tags);

        var clear = document.createElement("button");
        clear.type = "button";
        clear.className = "oa-tree-select__clear";
        clear.setAttribute("aria-label", "清空");
        clear.textContent = "×";
        clear.addEventListener("click", function (event) {
          event.stopPropagation();
          state.selected.clear();
          render();
        });
        trigger.appendChild(clear);
      }

      var caret = document.createElement("span");
      caret.className = "oa-tree-select__caret";
      trigger.appendChild(caret);
    }

    function render() {
      root.classList.toggle("is-open", state.open);
      root.replaceChildren();

      var trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "oa-tree-select__trigger";
      trigger.setAttribute("aria-haspopup", "tree");
      trigger.setAttribute("aria-expanded", String(state.open));
      trigger.addEventListener("click", function () {
        state.open = !state.open;
        render();
      });
      renderTrigger(trigger);

      var popup = document.createElement("div");
      popup.className = "oa-tree-select__popup";
      popup.setAttribute("role", "tree");
      renderRows(TREE_DATA, 0, popup);
      root.append(trigger, popup);
    }

    root.closePopup = function () {
      if (!state.open) return;
      state.open = false;
      render();
    };

    render();
    return root;
  }

  function mount() {
    var section = document.querySelector("section#select");
    if (!section || document.getElementById("oa-tree-select-demo")) return;

    var block = document.createElement("div");
    block.id = "oa-tree-select-demo";
    block.className = "oa-tree-select-section";
    block.innerHTML =
      '<h3>树结构选择器 TreeSelect</h3>' +
      '<p class="oa-tree-select-section__intro">用于具有层级关系的数据选择。支持三角图标逐级展开、单选互斥、多选联动、全选/半选、清空与禁用节点。</p>' +
      '<div class="oa-tree-select-grid">' +
      '<article class="oa-tree-select-card"><h4>单选树选择器</h4><div data-tree-slot="single"></div></article>' +
      '<article class="oa-tree-select-card"><h4>多选树选择器</h4><div data-tree-slot="multiple"></div></article>' +
      "</div>";

    block.querySelector('[data-tree-slot="single"]').appendChild(createDemo("single"));
    block.querySelector('[data-tree-slot="multiple"]').appendChild(createDemo("multiple"));
    section.appendChild(block);

    document.addEventListener("click", function (event) {
      block.querySelectorAll(".oa-tree-select").forEach(function (select) {
        if (!select.contains(event.target)) select.closePopup();
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      block.querySelectorAll(".oa-tree-select").forEach(function (select) {
        select.closePopup();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
