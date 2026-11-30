(function () {
  "use strict";
  // Final interaction layer for the consolidated picker demonstrations.

  if (window.__oaPickerLiveV3Mounted) return;
  window.__oaPickerLiveV3Mounted = true;

  var clockIcon =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="13" r="7.5" stroke="currentColor" stroke-width="1.7"/><path d="M12 9v4.4l3 1.8M8 3h8M12 3v2M5.5 6 3.8 4.3M18.5 6l1.7-1.7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  var caretIcon =
    '<svg class="oa-caret" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m7 10 5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function range(length) {
    return Array.from({ length: length }, function (_, index) {
      return index;
    });
  }

  function closeAll(except) {
    document.querySelectorAll(".oa-picker-live-v3 .oa-picker-control.is-open").forEach(function (control) {
      if (control !== except) control.classList.remove("is-open");
    });
  }

  function timeOption(value, selected, column) {
    return (
      '<button type="button" class="oa-time-option' +
      (selected === value ? " is-selected" : "") +
      '" data-column="' +
      column +
      '" data-value="' +
      value +
      '">' +
      pad(value) +
      "</button>"
    );
  }

  function buildTimePopup(control, mode) {
    var current = control.dataset.value || "";
    var parts = current ? current.split(":").map(Number) : [];
    var draft = {
      hour: Number.isFinite(parts[0]) ? parts[0] : 13,
      minute: Number.isFinite(parts[1]) ? parts[1] : 50,
      second: Number.isFinite(parts[2]) ? parts[2] : 5,
      endHour: 14,
      endMinute: 50
    };
    control.__oaDraft = draft;

    var columns =
      mode === "hour"
        ? [{ key: "hour", count: 24 }]
        : mode === "minute"
          ? [{ key: "hour", count: 24 }, { key: "minute", count: 60 }]
          : mode === "range"
            ? [
                { key: "hour", count: 24 },
                { key: "minute", count: 60 },
                { key: "endHour", count: 24 },
                { key: "endMinute", count: 60 }
              ]
            : [
                { key: "hour", count: 24 },
                { key: "minute", count: 60 },
                { key: "second", count: 60 }
              ];

    var popup = control.querySelector(".oa-picker-popup");
    popup.innerHTML =
      '<div class="oa-time-columns" style="--oa-time-columns:' +
      columns.length +
      '">' +
      columns
        .map(function (column) {
          return (
            '<div class="oa-time-column">' +
            range(column.count)
              .map(function (value) {
                return timeOption(value, draft[column.key], column.key);
              })
              .join("") +
            "</div>"
          );
        })
        .join("") +
      '</div><div class="oa-picker-popup-footer"><button type="button" class="oa-link-button" data-action="now">此刻</button><button type="button" class="oa-primary-button" data-action="confirm">确定</button></div>';

    popup.querySelectorAll(".oa-time-option").forEach(function (option) {
      option.addEventListener("click", function () {
        var key = option.dataset.column;
        draft[key] = Number(option.dataset.value);
        option.parentElement.querySelectorAll(".oa-time-option").forEach(function (item) {
          item.classList.toggle("is-selected", item === option);
        });
      });
    });

    popup.querySelector('[data-action="now"]').addEventListener("click", function () {
      var now = new Date();
      draft.hour = now.getHours();
      draft.minute = now.getMinutes();
      draft.second = now.getSeconds();
      draft.endHour = (now.getHours() + 1) % 24;
      draft.endMinute = now.getMinutes();
      buildTimePopup(control, mode);
    });

    popup.querySelector('[data-action="confirm"]').addEventListener("click", function () {
      var value;
      if (mode === "hour") {
        value = pad(draft.hour) + ":00";
      } else if (mode === "minute") {
        value = pad(draft.hour) + ":" + pad(draft.minute);
      } else if (mode === "range") {
        value =
          pad(draft.hour) +
          ":" +
          pad(draft.minute) +
          " → " +
          pad(draft.endHour) +
          ":" +
          pad(draft.endMinute);
      } else {
        value = pad(draft.hour) + ":" + pad(draft.minute) + ":" + pad(draft.second);
      }
      control.dataset.value = value;
      control.querySelector(".oa-picker-input").value = value;
      control.classList.remove("is-open");
    });
  }

  function timeControl(label, mode, size, value) {
    return (
      '<div class="oa-picker-example"><span class="oa-picker-label">' +
      label +
      '</span><div class="oa-picker-control oa-time-control ' +
      (size || "") +
      '" data-mode="' +
      mode +
      '" data-value="' +
      (value || "") +
      '"><input class="oa-picker-input" readonly placeholder="' +
      (mode === "range" ? "开始时间 → 结束时间" : "请选择时间") +
      '" value="' +
      (value || "") +
      '"><button type="button" class="oa-picker-icon-button" aria-label="打开时间选择面板">' +
      clockIcon +
      '</button><div class="oa-picker-popup"></div></div></div>'
    );
  }

  function mountTimePicker() {
    var section = document.getElementById("time-picker");
    if (!section) return;
    var heading = section.querySelector("h1,h2");
    section.innerHTML =
      (heading ? heading.outerHTML : "<h2>时间选择器 TimePicker</h2>") +
      '<div class="oa-picker-live-v3">' +
      '<p class="oa-picker-intro">时间触发器与下拉面板合并为一个受控组件。仅点击右侧时间图标打开面板，选择时间后点击“确定”回填并收起。</p>' +
      '<div class="oa-picker-group"><h3 class="oa-picker-group-title">单时间选择器</h3><div class="oa-picker-surface">' +
      timeControl("大尺寸（40px）", "second", "oa-size-large", "") +
      timeControl("中尺寸（36px）", "second", "", "13:50:05") +
      timeControl("小尺寸（28px）", "minute", "oa-size-small", "") +
      '</div></div><div class="oa-picker-group"><h3 class="oa-picker-group-title">时间范围选择器</h3><div class="oa-picker-surface">' +
      timeControl("时间范围", "range", "oa-range-control", "") +
      timeControl("已选时间范围", "range", "oa-range-control", "12:00 → 14:00") +
      "</div></div></div>";

    section.querySelectorAll(".oa-time-control").forEach(function (control) {
      var icon = control.querySelector(".oa-picker-icon-button");
      icon.addEventListener("click", function (event) {
        event.stopPropagation();
        var willOpen = !control.classList.contains("is-open");
        closeAll(control);
        control.classList.toggle("is-open", willOpen);
        if (willOpen) buildTimePopup(control, control.dataset.mode);
      });
    });
  }

  var selectOptions = ["智慧办公", "数据管理", "流程审批", "会议管理", "资产管理", "财务管理"];

  function selectControl(config) {
    var values = config.values || [];
    var multiple = !!config.multiple;
    return (
      '<div class="oa-picker-example"><span class="oa-picker-label">' +
      config.label +
      '</span><div class="oa-picker-control oa-select-control' +
      (multiple ? " is-multiple" : "") +
      (config.prefix ? " oa-prefix-control" : "") +
      '" data-multiple="' +
      multiple +
      '">' +
      (config.prefix ? '<span class="oa-prefix">' + config.prefix + "</span>" : "") +
      '<input class="oa-picker-input" readonly aria-label="' +
      config.label +
      '">' +
      (multiple
        ? '<div class="oa-tag-list"></div>'
        : '<span class="oa-select-value is-placeholder">请选择</span>') +
      '<button type="button" class="oa-picker-icon-button" aria-label="展开选择面板">' +
      caretIcon +
      '</button><div class="oa-picker-popup"><div class="oa-select-options"></div></div></div></div>'
    );
  }

  function renderSelect(control) {
    var multiple = control.dataset.multiple === "true";
    var values = control.__oaValues || [];
    var optionBox = control.querySelector(".oa-select-options");
    optionBox.innerHTML = selectOptions
      .map(function (option) {
        var selected = values.includes(option);
        return (
          '<button type="button" class="oa-select-option' +
          (selected ? " is-selected" : "") +
          '" data-value="' +
          option +
          '">' +
          (multiple ? '<span class="oa-select-check">✓</span>' : "") +
          '<span style="flex:1;overflow:hidden;text-overflow:ellipsis">' +
          option +
          "</span></button>"
        );
      })
      .join("");

    if (multiple) {
      control.querySelector(".oa-tag-list").innerHTML =
        values.length === 0
          ? '<span class="oa-select-value is-placeholder" style="position:static">请选择</span>'
          : values
              .slice(0, 3)
              .map(function (value) {
                return (
                  '<span class="oa-tag">' +
                  value +
                  '<button type="button" class="oa-tag-remove" data-remove="' +
                  value +
                  '" aria-label="删除' +
                  value +
                  '">×</button></span>'
                );
              })
              .join("") +
            (values.length > 3 ? '<span class="oa-tag">+' + (values.length - 3) + "</span>" : "");
      control.querySelectorAll(".oa-tag-remove").forEach(function (button) {
        button.addEventListener("click", function (event) {
          event.stopPropagation();
          control.__oaValues = values.filter(function (value) {
            return value !== button.dataset.remove;
          });
          renderSelect(control);
        });
      });
    } else {
      var valueNode = control.querySelector(".oa-select-value");
      valueNode.textContent = values[0] || "请选择";
      valueNode.classList.toggle("is-placeholder", values.length === 0);
    }

    optionBox.querySelectorAll(".oa-select-option").forEach(function (option) {
      option.addEventListener("click", function () {
        var value = option.dataset.value;
        if (multiple) {
          control.__oaValues = values.includes(value)
            ? values.filter(function (item) {
                return item !== value;
              })
            : values.concat(value);
          renderSelect(control);
        } else {
          control.__oaValues = [value];
          renderSelect(control);
          control.classList.remove("is-open");
        }
      });
    });
  }

  function mountSelect() {
    var section = document.getElementById("select");
    if (!section) return;
    var heading = section.querySelector("h1,h2");
    section.innerHTML =
      (heading ? heading.outerHTML : "<h2>选择器 Select</h2>") +
      '<div class="oa-picker-live-v3">' +
      '<p class="oa-picker-intro">默认、悬浮、聚焦、选中和展开状态由同一个受控组件承载。点击右侧三角箭头展开；单选互斥回填，多选支持增删标签。</p>' +
      '<div class="oa-picker-group"><h3 class="oa-picker-group-title">选择器</h3><div class="oa-picker-surface">' +
      selectControl({ label: "单选选择器", values: [] }) +
      selectControl({ label: "带前缀选择器", prefix: "城市", values: ["智慧办公"] }) +
      selectControl({ label: "多选选择器", multiple: true, values: ["智慧办公", "流程审批"] }) +
      selectControl({ label: "轻量选择器", values: ["数据管理"] }) +
      "</div></div></div>";

    section.querySelectorAll(".oa-select-control").forEach(function (control, index) {
      control.__oaValues =
        index === 1 ? ["智慧办公"] : index === 2 ? ["智慧办公", "流程审批"] : index === 3 ? ["数据管理"] : [];
      renderSelect(control);
      control.querySelector(".oa-picker-icon-button").addEventListener("click", function (event) {
        event.stopPropagation();
        var willOpen = !control.classList.contains("is-open");
        closeAll(control);
        control.classList.toggle("is-open", willOpen);
      });
    });
  }

  function normalizeDateIcons() {
    var section = document.getElementById("date-picker");
    if (!section) return;
    section.querySelectorAll("input").forEach(function (input) {
      var parent = input.parentElement;
      if (!parent) return;
      parent.style.position = "relative";
      input.style.paddingRight = "36px";
      var icons = parent.querySelectorAll("svg");
      if (!icons.length) return;
      var icon = icons[icons.length - 1];
      icon.style.position = "absolute";
      icon.style.right = "8px";
      icon.style.top = "50%";
      icon.style.width = "16px";
      icon.style.height = "16px";
      icon.style.transform = "translateY(-50%)";
    });
  }

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".oa-picker-control")) closeAll();
  });

  function mount() {
    mountTimePicker();
    mountSelect();
    normalizeDateIcons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
