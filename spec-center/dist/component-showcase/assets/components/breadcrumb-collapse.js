/**
 * 面包屑省略菜单交互（data-bc-collapse）
 * - 收起态：首页 > … > 四级导航 > 五级导航，中间层级收入省略菜单
 * - 点击 … 展开下拉面板，隐藏层级逐项展示（每项为独立点击区域）
 * - 点击面板内层级：该层级代入面包屑对应位置（蓝色高亮），面板同步移除该项
 * - 全部代入后省略号消失，展示完整路径；点击已代入项可收回省略菜单，演示可循环
 * 事件统一走 document capture 委托，规避全局 atomic-protect 脚本的 stopPropagation。
 */
(function () {
  "use strict";

  var STATE = new WeakMap();

  /* ── 样式 ── */
  var style = document.createElement("style");
  style.textContent = [
    "[data-bc-collapse] a{transition:color .12s linear}",
    "[data-bc-collapse] a:hover{color:#d68e10!important}",
    "[data-bc-ellipsis]{transition:background .12s linear,color .12s linear}",
    "[data-bc-ellipsis]:hover{color:#d68e10;background:#F0F2F5}",
    "[data-bc-menu-item]{transition:background .12s linear,color .12s linear}",
    "[data-bc-menu-item]:hover{background:#F5F7FA;color:#d68e10}",
    "[data-bc-restore]{transition:background .12s linear}",
    "[data-bc-restore]:hover{background:#fffae6}"
  ].join("\n");
  document.head.appendChild(style);

  var SEP = '<span data-bc-sep style="color:#C9CED6;font-size:12px">&gt;</span>';

  function getState(root) {
    var state = STATE.get(root);
    if (!state) {
      var items = (root.getAttribute("data-bc-items") || "").split("|").filter(Boolean);
      /* 隐藏区间：除首页与末尾两级外的中间层级 */
      var hidden = [];
      for (var i = 1; i <= items.length - 3; i++) hidden.push(i);
      state = { items: items, initialHidden: hidden.slice(), hidden: hidden.slice(), open: false };
      STATE.set(root, state);
    }
    return state;
  }

  function render(root) {
    var state = getState(root);
    var items = state.items;
    var last = items.length - 1;
    var parts = [];
    var ellipsisPlaced = false;

    items.forEach(function (label, i) {
      if (state.hidden.indexOf(i) !== -1) {
        if (!ellipsisPlaced) {
          ellipsisPlaced = true;
          if (parts.length) parts.push(SEP);
          parts.push('<span data-bc-ellipsis role="button" tabindex="0" aria-haspopup="true" aria-expanded="' + (state.open ? "true" : "false") + '" title="展开省略的层级" style="color:#5F6A7A;cursor:pointer;background:' + (state.open ? "#F0F2F5" : "#F5F7FA") + ';border-radius:4px;padding:0 6px;font-size:13px;line-height:20px">…</span>');
        }
        return;
      }
      if (parts.length) parts.push(SEP);
      if (i === last) {
        parts.push('<span style="color:#262626;font-weight:600">' + label + "</span>");
      } else if (state.initialHidden.indexOf(i) !== -1) {
        /* 从省略菜单代入的层级：蓝色高亮，点击可收回 */
        parts.push('<span data-bc-restore="' + i + '" role="button" tabindex="0" title="点击收回省略菜单" style="color:#d68e10;cursor:pointer;background:#F0F7FF;border-radius:4px;padding:0 6px;line-height:22px">' + label + "</span>");
      } else {
        parts.push('<a href="javascript:void(0)" style="color:#5F6A7A;text-decoration:none">' + label + "</a>");
      }
    });

    /* 省略菜单面板：隐藏层级逐项独立展示 */
    if (state.hidden.length) {
      var rows = state.hidden.map(function (i) {
        return '<div data-bc-menu-item="' + i + '" role="button" tabindex="0" style="padding:6px 12px;font-size:13px;color:#5F6A7A;cursor:pointer;white-space:nowrap">' + items[i] + "</div>";
      }).join("");
      parts.push('<div data-bc-menu style="display:' + (state.open ? "block" : "none") + ';position:absolute;left:0;top:0;background:#fff;border:1px solid #EBEDF0;border-radius:6px;box-shadow:0 4px 12px rgba(0,0,0,.08);padding:4px 0;min-width:120px;z-index:5">' + rows + "</div>");
    }

    root.innerHTML = parts.join("");

    /* 面板定位：省略号正下方，间距 4px */
    if (state.open && state.hidden.length) {
      var ellipsis = root.querySelector("[data-bc-ellipsis]");
      var menu = root.querySelector("[data-bc-menu]");
      if (ellipsis && menu) {
        menu.style.left = ellipsis.offsetLeft + "px";
        menu.style.top = ellipsis.offsetTop + ellipsis.offsetHeight + 4 + "px";
      }
    }
  }

  function closeAll(except) {
    document.querySelectorAll("[data-bc-collapse]").forEach(function (root) {
      var state = STATE.get(root);
      if (state && state.open && root !== except) {
        state.open = false;
        render(root);
      }
    });
  }

  function notifySpecPanel(state, trigger) {
    if (window.updateDsSpecPanel) window.updateDsSpecPanel("breadcrumb", state, trigger);
  }

  function handleActivate(target) {
    var root = target.closest("[data-bc-collapse]");
    if (!root) return false;
    var state = getState(root);

    var ellipsis = target.closest("[data-bc-ellipsis]");
    if (ellipsis) {
      state.open = !state.open;
      closeAll(root);
      render(root);
      notifySpecPanel(state.open ? "open" : "default", root.querySelector("[data-bc-ellipsis]"));
      return true;
    }

    var menuItem = target.closest("[data-bc-menu-item]");
    if (menuItem) {
      var index = parseInt(menuItem.getAttribute("data-bc-menu-item"), 10);
      state.hidden = state.hidden.filter(function (i) { return i !== index; });
      if (!state.hidden.length) state.open = false; /* 全部代入后省略号消失 */
      render(root);
      notifySpecPanel("default", root);
      return true;
    }

    var restore = target.closest("[data-bc-restore]");
    if (restore) {
      var backIndex = parseInt(restore.getAttribute("data-bc-restore"), 10);
      if (state.hidden.indexOf(backIndex) === -1) {
        state.hidden.push(backIndex);
        state.hidden.sort(function (a, b) { return a - b; });
      }
      render(root);
      return true;
    }
    return false;
  }

  /* capture 阶段委托：绕过全局按钮脚本的 stopPropagation */
  document.addEventListener("click", function (event) {
    if (!(event.target instanceof Element) || !event.target.isConnected) return;
    if (handleActivate(event.target)) {
      event.preventDefault();
      event.stopPropagation(); /* 阻断冒泡，避免全局 closeAllAntPopups 重置 aria-expanded */
      return;
    }
    /* 点击组件外部：关闭所有省略面板 */
    if (!event.target.closest("[data-bc-collapse]")) closeAll(null);
  }, true);

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    if (!(event.target instanceof Element)) return;
    if (event.target.closest("[data-bc-ellipsis],[data-bc-menu-item],[data-bc-restore]")) {
      event.preventDefault();
      event.stopPropagation(); /* 防止全局按钮脚本的键盘绑定重复触发 */
      handleActivate(event.target);
    }
  }, true);

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeAll(null);
  });

  function init() {
    document.querySelectorAll("[data-bc-collapse]").forEach(render);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
