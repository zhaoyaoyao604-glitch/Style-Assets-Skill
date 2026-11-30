(function () {
  "use strict";

  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function fmt(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function daysIn(y, m) { return new Date(y, m + 1, 0).getDate(); }
  function firstDay(y, m) { return new Date(y, m, 1).getDay(); }
  function parseStr(s) {
    if (!s) return null;
    var p = s.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function isSameDay(a, b) { return a && b && a.getTime() === b.getTime(); }

  /* ============================================================
   *  Calendar Panel
   * ============================================================ */
  function buildCalendar(viewDate, selectedDate, opts) {
    opts = opts || {};
    var y = viewDate.getFullYear(), m = viewDate.getMonth();
    var td = today();
    var days = daysIn(y, m);
    var start = firstDay(y, m);
    var prevDays = daysIn(y, m - 1);
    var WEEKS = ["日", "一", "二", "三", "四", "五", "六"];

    var html = '<div class="oa-cal-header">' +
      '<button type="button" data-cal="prev-year">&laquo;</button>' +
      '<button type="button" data-cal="prev-month">&lsaquo;</button>' +
      '<span class="oa-cal-title">' + y + " 年 " + pad(m + 1) + " 月</span>" +
      '<button type="button" data-cal="next-month">&rsaquo;</button>' +
      '<button type="button" data-cal="next-year">&raquo;</button>' +
      '</div>';

    html += '<div class="oa-cal-weekdays">' +
      WEEKS.map(function (w) { return '<div class="oa-cal-weekday">' + w + "</div>"; }).join("") +
      "</div>";

    html += '<div class="oa-cal-days">';
    // prev month tail
    for (var p = start; p > 0; p--) {
      html += '<button type="button" class="oa-cal-day oa-prev" data-date="' +
        (y) + "-" + pad(m) + "-" + pad(prevDays - p + 1) + '">' +
        (prevDays - p + 1) + "</button>";
    }
    for (var d = 1; d <= days; d++) {
      var date = new Date(y, m, d);
      var cls = "oa-cal-day";
      if (isSameDay(date, td)) cls += " oa-today";
      if (isSameDay(date, selectedDate)) cls += " is-selected";
      html += '<button type="button" class="' + cls + '" data-date="' +
        y + "-" + pad(m + 1) + "-" + pad(d) + '">' + d + "</button>";
    }
    var total = start + days;
    var tail = total % 7 === 0 ? 0 : 7 - (total % 7);
    for (var t = 1; t <= tail; t++) {
      html += '<button type="button" class="oa-cal-day oa-next" data-date="' +
        y + "-" + pad(m + 2) + "-" + pad(t) + '">' + t + "</button>";
    }
    html += "</div>";
    html += '<div class="oa-cal-footer"><button type="button" data-cal="today">今天</button></div>';
    return html;
  }

  /* ============================================================
   *  Calendar Icon SVG
   * ============================================================ */
  var CAL_ICON = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none">' +
    '<rect x="1.75" y="2.333" width="10.5" height="9.917" rx="1.167" stroke="currentColor" stroke-width="1"/>' +
    '<line x1="1.75" y1="5.833" x2="12.25" y2="5.833" stroke="currentColor" stroke-width="1"/>' +
    '<line x1="4.667" y1="1.75" x2="4.667" y2="3.5" stroke="currentColor" stroke-width="1" stroke-linecap="round"/>' +
    '<line x1="9.333" y1="1.75" x2="9.333" y2="3.5" stroke="currentColor" stroke-width="1" stroke-linecap="round"/>' +
    "</svg>";

  var SWAP_ICON = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none">' +
    '<path d="M2 5h8l-2-2M12 9H4l2 2" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</svg>";

  /* ============================================================
   *  Main: upgradeDatePicker
   * ============================================================ */
  function upgradeDatePicker() {
    var section = document.getElementById("date-picker");
    if (!section) return;

    var state = {
      mode: "single",
      size: "middle",
      uiState: "default",
      values: [null, null],
      activeEndpoint: 0,
      viewDate: today(),
      isOpen: false
    };

    var demo;

    /* 尺寸与选择器 oa2 体系一致：大 40 / 中 36 / 小 28 */
    var sizes = [
      { key: "large", label: "大 40px" },
      { key: "middle", label: "中 36px" },
      { key: "small", label: "小 28px" }
    ];

    /* --- Toolbar（与选择器一致的 oa2 芯片工具栏） --- */
    function renderToolbar() {
      return '<div class="oa2-toolbar">' +
        '<span class="oa2-toolbar-label">尺寸</span>' +
        sizes.map(function (s) {
          return '<button class="oa2-chip' + (s.key === state.size ? " is-active" : "") + '" type="button" data-date-size="' + s.key + '">' + s.label + '</button>';
        }).join("") +
        '<span class="oa2-toolbar-label" style="margin-left:12px">类型</span>' +
        '<button class="oa2-chip' + (state.mode === "single" ? " is-active" : "") + '" type="button" data-date-mode="single">单日期</button>' +
        '<button class="oa2-chip' + (state.mode === "range" ? " is-active" : "") + '" type="button" data-date-mode="range">日期范围</button>' +
        '<span class="oa2-toolbar-label" style="margin-left:12px">状态</span>' +
        '<button class="oa2-chip' + (state.uiState === "default" ? " is-active" : "") + '" type="button" data-date-state="default">常规</button>' +
        '<button class="oa2-chip' + (state.uiState === "disabled" ? " is-active" : "") + '" type="button" data-date-state="disabled">禁用</button>' +
        '<button class="oa2-chip' + (state.uiState === "error" ? " is-active" : "") + '" type="button" data-date-state="error">异常</button>' +
        '</div>';
    }

    /* --- Trigger 内容（oa2-trigger 结构，与选择器一致） --- */
    function renderTriggerInner() {
      if (state.mode === "single") {
        var val = state.values[0] ? fmt(state.values[0]) : "";
        return '<span class="oa2-trigger-value' + (val ? "" : " oa2-placeholder") + '">' + (val || "请选择日期") + '</span>';
      }
      var v0 = state.values[0] ? fmt(state.values[0]) : "";
      var v1 = state.values[1] ? fmt(state.values[1]) : "";
      return '<span class="oa2-range-half' + (state.isOpen && state.activeEndpoint === 0 ? " is-active" : "") + (v0 ? "" : " oa2-placeholder") + '" data-endpoint="0">' + (v0 || "开始日期") + '</span>' +
        '<span class="oa2-range-sep">' + SWAP_ICON + '</span>' +
        '<span class="oa2-range-half' + (state.isOpen && state.activeEndpoint === 1 ? " is-active" : "") + (v1 ? "" : " oa2-placeholder") + '" data-endpoint="1">' + (v1 || "结束日期") + '</span>';
    }

    /* --- Render --- */
    function render() {
      var controlCls = "oa2-control" +
        (state.isOpen ? " is-open" : "") +
        (state.uiState === "disabled" ? " is-disabled" : "") +
        (state.uiState === "error" ? " is-error" : "");
      demo.innerHTML =
        renderToolbar() +
        '<div class="' + controlCls + '" data-size="' + state.size + '" id="oa2-date-control">' +
          '<div class="oa2-trigger">' + renderTriggerInner() +
            '<button class="oa2-icon-button" type="button" aria-label="展开日期面板" data-action="toggle-panel">' + CAL_ICON + '</button>' +
          '</div>' +
          '<div class="oa2-popup oa2-date-panel">' + buildCalendar(state.viewDate, state.values[state.activeEndpoint]) + '</div>' +
          '<div class="oa2-error-text">' + (state.uiState === "error" ? "日期内容有误，请重新选择" : "") + '</div>' +
        '</div>';
    }

    /* --- Build --- */
    function build() {
      var existing = section.querySelector(".oa-picker-demo, .oa2-demo");
      if (existing) existing.remove();

      demo = document.createElement("div");
      demo.className = "oa2-demo";
      render();

      var firstSub = section.querySelector(".sub-title");
      if (firstSub) firstSub.insertAdjacentElement("afterend", demo);
      else section.appendChild(demo);
      bindEvents();
    }

    /* --- Close on outside click --- */
    function closePanel() {
      if (!state.isOpen) return;
      state.isOpen = false;
      render();
    }

    document.addEventListener("click", function (e) {
      if (!demo) return;
      /* render() 重建 DOM 后原 target 已脱离文档，属于内部点击，不能误判为外部 */
      if (e.target instanceof Element && !e.target.isConnected) return;
      if (!demo.contains(e.target)) closePanel();
    });

    /* --- Events（capture 阶段委托：innerHTML 重渲染后依旧有效，
     * 且不受页面 atomic-protect 脚本对 button 的 stopPropagation 影响 --- */
    function bindEvents() {
      demo.addEventListener("click", function (e) {
        var btn;

        /* 尺寸芯片 */
        btn = e.target.closest("[data-date-size]");
        if (btn) { state.size = btn.getAttribute("data-date-size"); render(); return; }

        /* 类型芯片 */
        btn = e.target.closest("[data-date-mode]");
        if (btn) {
          state.mode = btn.getAttribute("data-date-mode");
          state.isOpen = false;
          state.values = [null, null];
          state.activeEndpoint = 0;
          state.viewDate = today();
          render();
          return;
        }

        /* 状态芯片 */
        btn = e.target.closest("[data-date-state]");
        if (btn) {
          state.uiState = btn.getAttribute("data-date-state");
          if (state.uiState === "disabled") state.isOpen = false;
          render();
          return;
        }

        if (state.uiState === "disabled") return;

        /* 图标开合面板 */
        btn = e.target.closest('[data-action="toggle-panel"]');
        if (btn) {
          state.isOpen = !state.isOpen;
          if (state.isOpen) {
            state.viewDate = state.values[state.activeEndpoint] || today();
          }
          render();
          return;
        }

        /* 范围端点切换 */
        btn = e.target.closest("[data-endpoint]");
        if (btn) {
          var idx = +btn.getAttribute("data-endpoint");
          state.activeEndpoint = idx;
          state.isOpen = true;
          state.viewDate = state.values[idx] || state.viewDate;
          render();
          return;
        }

        /* calendar nav */
        btn = e.target.closest("[data-cal]");
        if (btn) {
          var calAction = btn.getAttribute("data-cal");
          var vd = state.viewDate;
          if (calAction === "prev-year") state.viewDate = new Date(vd.getFullYear() - 1, vd.getMonth(), 1);
          else if (calAction === "prev-month") state.viewDate = new Date(vd.getFullYear(), vd.getMonth() - 1, 1);
          else if (calAction === "next-month") state.viewDate = new Date(vd.getFullYear(), vd.getMonth() + 1, 1);
          else if (calAction === "next-year") state.viewDate = new Date(vd.getFullYear() + 1, vd.getMonth(), 1);
          else if (calAction === "today") {
            state.values[state.activeEndpoint] = today();
            state.isOpen = false;
          }
          render();
          return;
        }

        /* day selection */
        btn = e.target.closest("[data-date]");
        if (btn) {
          var picked = parseStr(btn.getAttribute("data-date"));
          state.values[state.activeEndpoint] = picked;
          if (state.mode === "single") {
            state.isOpen = false;
          } else {
            /* range: auto advance */
            if (state.activeEndpoint === 0) {
              state.activeEndpoint = 1;
              if (!state.values[1] || state.values[1] < picked) {
                state.viewDate = new Date(picked.getFullYear(), picked.getMonth(), 1);
              }
            } else {
              state.isOpen = false;
            }
          }
          render();
        }
      }, true);
    }

    build();
  }

  /* ============================================================
   *  Bootstrap
   * ============================================================ */
  function boot() {
    upgradeDatePicker();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
