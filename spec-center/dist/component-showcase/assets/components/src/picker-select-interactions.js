(function () {
  "use strict";

  var timeOptions = {
    hour: Array.from({ length: 24 }, function (_, index) {
      return String(index).padStart(2, "0");
    }),
    minute: Array.from({ length: 60 }, function (_, index) {
      return String(index).padStart(2, "0");
    }),
    second: Array.from({ length: 60 }, function (_, index) {
      return String(index).padStart(2, "0");
    })
  };

  function sectionTitle(icon, cn, en) {
    return '<h2 class="oa-section-title"><span aria-hidden="true">' + icon +
      "</span><span>" + cn + " " + en + "</span></h2>";
  }

  function closeOtherPanels(current) {
    document.querySelectorAll(".oa-picker-demo.is-open, .oa-select-demo.is-open").forEach(function (demo) {
      if (demo !== current) {
        demo.classList.remove("is-open");
        var panel = demo.querySelector(".oa-picker-panel, .oa-select-panel");
        if (panel) panel.hidden = true;
      }
    });
  }

  function timeColumn(part, selected) {
    return '<div class="oa-time-column" data-time-column="' + part + '">' +
      timeOptions[part].map(function (value) {
        return '<button type="button" data-time-part="' + part + '" data-time-value="' + value +
          '" class="' + (selected === value ? "is-selected" : "") + '">' + value + "</button>";
      }).join("") + "</div>";
  }

  function upgradeTimePicker() {
    /* 跳过：由 showcase.html 内联 mountTimePicker() 接管 */
    return;
    var section = document.getElementById("time-picker");
    if (!section || section.dataset.oaInteractiveUpgraded) return;
    section.dataset.oaInteractiveUpgraded = "true";
    section.classList.add("oa-interactive-section");

    /* 保留已有静态展示，追加点交互式演示区域 */
    var wrapper = document.createElement("div");
    wrapper.className = "oa-timepicker-interactive";
    wrapper.innerHTML =
      '<div class="oa-demo-card" style="margin-top:20px">' +
        '<h3>交互演示 — 点击时钟图标展开面板，选择时间后点击确定</h3>' +
        '<div class="oa-demo-toolbar" data-group="mode">' +
          '<button type="button" class="is-active" data-mode="single">单时间</button>' +
          '<button type="button" data-mode="range">时间范围</button>' +
        '</div>' +
        '<div class="oa-demo-toolbar" data-group="format">' +
          '<button type="button" data-format="HH">仅时 HH</button>' +
          '<button type="button" data-format="HH:mm">时分 HH:mm</button>' +
          '<button type="button" class="is-active" data-format="HH:mm:ss">时分秒 HH:mm:ss</button>' +
        '</div>' +
        '<div class="oa-demo-toolbar" data-group="status">' +
          '<button type="button" class="is-active" data-status="normal">常规</button>' +
          '<button type="button" data-status="disabled">禁用</button>' +
          '<button type="button" data-status="error">异常</button>' +
        '</div>' +
        '<div class="oa-picker-demo is-middle">' +
          '<label class="oa-trigger-label">单时间 / 时间范围选择器</label>' +
          '<div class="oa-picker-trigger" data-tp-trigger>' +
            '<span class="oa-tp-start" data-tp-start></span>' +
            '<span class="oa-tp-sep" data-tp-sep>→</span>' +
            '<span class="oa-tp-end" data-tp-end></span>' +
            '<button class="oa-picker-icon" type="button" aria-label="展开时间选择面板" data-tp-icon>' +
              '<svg class="hiui" style="font-size:14px"><use href="#hiui-common-alarm-clock"/></svg>' +
            '</button>' +
          '</div>' +
          '<div class="oa-picker-panel" hidden data-tp-panel></div>' +
          '<div class="oa-error-text" data-tp-error aria-live="polite"></div>' +
        '</div>' +
      "</div>";
    section.appendChild(wrapper);

    var demo = wrapper.querySelector(".oa-picker-demo");
    var trigger = wrapper.querySelector("[data-tp-trigger]");
    var startEl = wrapper.querySelector("[data-tp-start]");
    var sepEl = wrapper.querySelector("[data-tp-sep]");
    var endEl = wrapper.querySelector("[data-tp-end]");
    var icon = wrapper.querySelector("[data-tp-icon]");
    var panel = wrapper.querySelector("[data-tp-panel]");
    var error = wrapper.querySelector("[data-tp-error]");
    var state = {
      mode: "single",
      format: "HH:mm:ss",
      status: "normal",
      activeEndpoint: 0,
      values: [["13", "50", "05"], ["14", "00", "00"]]
    };

    var formatColumns = { "HH": ["hour"], "HH:mm": ["hour", "minute"], "HH:mm:ss": ["hour", "minute", "second"] };

    function formatValue(value) {
      var cols = formatColumns[state.format];
      return cols.map(function (part) {
        return value[{ hour: 0, minute: 1, second: 2 }[part]];
      }).join(":");
    }

    function renderTrigger() {
      var hasValue = demo.classList.contains("has-value");
      if (state.mode === "single") {
        sepEl.style.display = "none";
        endEl.style.display = "none";
        startEl.textContent = hasValue ? formatValue(state.values[0]) : "";
        if (!hasValue) startEl.setAttribute("data-placeholder", "请选择时间");
        else startEl.removeAttribute("data-placeholder");
      } else {
        sepEl.style.display = "";
        endEl.style.display = "";
        if (hasValue) {
          startEl.textContent = formatValue(state.values[0]);
          startEl.removeAttribute("data-placeholder");
          endEl.textContent = formatValue(state.values[1]);
          endEl.removeAttribute("data-placeholder");
        } else {
          startEl.textContent = "";
          startEl.setAttribute("data-placeholder", "开始时间");
          endEl.textContent = "";
          endEl.setAttribute("data-placeholder", "结束时间");
        }
      }
      demo.classList.toggle("is-disabled", state.status === "disabled");
      demo.classList.toggle("is-error", state.status === "error");
      icon.disabled = state.status === "disabled";
      error.textContent = state.status === "error" ? "时间格式有误，请重新选择" : "";
    }

    function renderPanel() {
      var current = state.values[state.activeEndpoint];
      var cols = formatColumns[state.format];
      var columnsHtml = cols.map(function (part) {
        return timeColumn(part, current[{ hour: 0, minute: 1, second: 2 }[part]]);
      }).join("");

      var isHourOnly = state.format === "HH";
      var actionsHtml = '<div class="oa-panel-actions' +
        (isHourOnly ? " oa-center" : "") + '">' +
        '<button type="button" data-action="now">此刻</button>' +
        (isHourOnly ? "" : '<button type="button" class="oa-primary" data-action="confirm">确定</button>') +
        "</div>";

      panel.innerHTML =
        (state.mode === "range"
          ? '<div class="oa-time-endpoints">' +
              '<button type="button" data-endpoint="0" class="' + (state.activeEndpoint === 0 ? "is-active" : "") +
              '">开始 ' + formatValue(state.values[0]) + "</button>" +
              '<button type="button" data-endpoint="1" class="' + (state.activeEndpoint === 1 ? "is-active" : "") +
              '">结束 ' + formatValue(state.values[1]) + "</button>" +
            "</div>"
          : "") +
        '<div class="oa-time-columns oa-cols-' + cols.length + '">' +
          columnsHtml +
        "</div>" +
        actionsHtml;
      requestAnimationFrame(function () {
        panel.querySelectorAll(".oa-time-column").forEach(function (column) {
          var selected = column.querySelector(".is-selected");
          if (selected) column.scrollTop = Math.max(0, selected.offsetTop - 64);
        });
      });
    }

    function setToolbar(group, value) {
      wrapper.querySelectorAll('[data-group="' + group + '"] button').forEach(function (button) {
        button.classList.toggle("is-active", button.dataset[group] === value);
      });
    }

    wrapper.addEventListener("click", function (event) {
      var modeButton = event.target.closest("[data-mode]");
      var formatButton = event.target.closest("[data-format]");
      var statusButton = event.target.closest("[data-status]");
      if (modeButton) {
        state.mode = modeButton.dataset.mode;
        state.activeEndpoint = 0;
        demo.classList.remove("has-value");
        setToolbar("mode", state.mode);
        renderTrigger();
        if (demo.classList.contains("is-open")) renderPanel();
        return;
      }
      if (formatButton) {
        state.format = formatButton.dataset.format;
        setToolbar("format", state.format);
        renderTrigger();
        if (demo.classList.contains("is-open")) renderPanel();
        return;
      }
      if (statusButton) {
        state.status = statusButton.dataset.status;
        setToolbar("status", state.status);
        if (state.status === "disabled") {
          demo.classList.remove("is-open");
          panel.hidden = true;
        }
        renderTrigger();
        return;
      }
      if (event.target.closest(".oa-picker-icon")) {
        if (state.status === "disabled") return;
        closeOtherPanels(demo);
        var open = !demo.classList.contains("is-open");
        demo.classList.toggle("is-open", open);
        panel.hidden = !open;
        if (open) renderPanel();
        return;
      }
      var endpoint = event.target.closest("[data-endpoint]");
      if (endpoint) {
        state.activeEndpoint = Number(endpoint.dataset.endpoint);
        renderPanel();
        return;
      }
      var valueButton = event.target.closest("[data-time-value]");
      if (valueButton) {
        var partIndex = { hour: 0, minute: 1, second: 2 }[valueButton.dataset.timePart];
        state.values[state.activeEndpoint][partIndex] = valueButton.dataset.timeValue;
        renderPanel();
        return;
      }
      var action = event.target.closest("[data-action]");
      if (!action) return;
      if (action.dataset.action === "now") {
        var now = new Date();
        state.values[state.activeEndpoint] = [
          String(now.getHours()).padStart(2, "0"),
          String(now.getMinutes()).padStart(2, "0"),
          String(now.getSeconds()).padStart(2, "0")
        ];
        if (state.format === "HH") {
          /* HH 格式：点此刻直接确认并关闭 */
          demo.classList.add("has-value");
          state.status = "normal";
          setToolbar("status", "normal");
          renderTrigger();
          demo.classList.remove("is-open");
          panel.hidden = true;
        } else {
          renderPanel();
        }
      } else {
        /* 确定按钮：将选中值代入选择器 */
        demo.classList.add("has-value");
        state.status = "normal";
        setToolbar("status", "normal");
        renderTrigger();
        demo.classList.remove("is-open");
        panel.hidden = true;
      }
    });

    renderTrigger();
  }

  function selectMarkup(config) {
    return '<div class="oa-select-demo ' + (config.light ? "oa-light-select" : "") +
      '" data-multiple="' + Boolean(config.multiple) + '">' +
      '<label class="oa-trigger-label">' + config.label + "</label>" +
      '<div class="oa-select-trigger">' +
        (config.prefix ? '<span class="oa-select-prefix">' + config.prefix + "</span>" : "") +
        '<span class="oa-select-value"></span>' +
        '<button type="button" class="oa-select-clear" aria-label="清空选择" hidden>×</button>' +
        '<button type="button" class="oa-select-arrow" aria-label="展开选项"><span class="oa-triangle"></span></button>' +
      "</div>" +
      '<div class="oa-select-panel" hidden></div>' +
      '<div class="oa-error-text" aria-live="polite"></div>' +
    "</div>";
  }

  function enhanceSelect(demo, options, initial) {
    var multiple = demo.dataset.multiple === "true";
    var selected = multiple ? initial.slice() : initial;
    var triggerValue = demo.querySelector(".oa-select-value");
    var arrow = demo.querySelector(".oa-select-arrow");
    var clear = demo.querySelector(".oa-select-clear");
    var panel = demo.querySelector(".oa-select-panel");

    function renderValue() {
      if (multiple) {
        if (!selected.length) {
          triggerValue.innerHTML = '<span class="oa-select-placeholder">请选择</span>';
        } else {
          triggerValue.innerHTML = '<span class="oa-select-tags">' + selected.map(function (value) {
            return '<span class="oa-select-tag">' + value +
              '<button type="button" data-remove="' + value + '" aria-label="删除' + value + '">×</button></span>';
          }).join("") + "</span>";
        }
      } else {
        triggerValue.innerHTML = selected
          ? '<span class="oa-select-value">' + selected + "</span>"
          : '<span class="oa-select-placeholder">请选择</span>';
      }
      clear.hidden = multiple ? selected.length === 0 : !selected;
    }

    function renderPanel() {
      panel.innerHTML = options.map(function (option) {
        var checked = multiple ? selected.indexOf(option) >= 0 : selected === option;
        return '<button type="button" class="oa-select-option ' + (checked ? "is-selected" : "") +
          '" data-option="' + option + '">' +
          (multiple ? '<input type="checkbox" tabindex="-1" ' + (checked ? "checked" : "") + ">" : "") +
          "<span>" + option + "</span></button>";
      }).join("");
    }

    arrow.addEventListener("click", function () {
      if (demo.classList.contains("is-disabled")) return;
      closeOtherPanels(demo);
      var open = !demo.classList.contains("is-open");
      demo.classList.toggle("is-open", open);
      panel.hidden = !open;
      if (open) renderPanel();
    });

    clear.addEventListener("click", function () {
      selected = multiple ? [] : "";
      renderValue();
      renderPanel();
    });

    triggerValue.addEventListener("click", function (event) {
      var remove = event.target.closest("[data-remove]");
      if (!remove || !multiple) return;
      selected = selected.filter(function (value) {
        return value !== remove.dataset.remove;
      });
      renderValue();
      renderPanel();
    });

    panel.addEventListener("click", function (event) {
      var option = event.target.closest("[data-option]");
      if (!option) return;
      var value = option.dataset.option;
      if (multiple) {
        selected = selected.indexOf(value) >= 0
          ? selected.filter(function (item) { return item !== value; })
          : selected.concat(value);
        renderValue();
        renderPanel();
      } else {
        selected = value;
        renderValue();
        demo.classList.remove("is-open");
        panel.hidden = true;
      }
    });

    renderValue();
  }

  function upgradeSelect() {
    var section = document.getElementById("select");
    if (!section || section.dataset.oaInteractiveUpgraded) return;
    section.dataset.oaInteractiveUpgraded = "true";
    section.classList.add("oa-interactive-section");
    section.innerHTML = sectionTitle("⌄", "选择器", "Select") +
      '<div class="oa-demo-card">' +
        '<h3>状态合并交互演示</h3>' +
        '<div class="oa-demo-toolbar" data-group="select-status">' +
          '<button type="button" class="is-active" data-select-status="normal">常规</button>' +
          '<button type="button" data-select-status="disabled">禁用</button>' +
          '<button type="button" data-select-status="error">异常</button>' +
        "</div>" +
        '<div class="oa-select-grid">' +
          selectMarkup({ label: "常规选择器", prefix: "", multiple: false }) +
          selectMarkup({ label: "带前缀标签", prefix: "城市", multiple: false }) +
          selectMarkup({ label: "多选选择器（TAG型）", prefix: "", multiple: true }) +
          selectMarkup({ label: "轻量选择器（内嵌型）", prefix: "", multiple: false, light: true }) +
        "</div>" +
      "</div>";

    var demos = Array.from(section.querySelectorAll(".oa-select-demo"));
    enhanceSelect(demos[0], ["智慧办公", "基金运营", "审批中心", "数据中心"], "");
    enhanceSelect(demos[1], ["深圳", "北京", "上海", "广州"], "深圳");
    enhanceSelect(demos[2], ["北京", "深圳", "上海", "广州"], ["北京", "深圳"]);
    enhanceSelect(demos[3], ["列表视图", "宫格视图", "图表视图"], "列表视图");

    section.querySelector("[data-group='select-status']").addEventListener("click", function (event) {
      var button = event.target.closest("[data-select-status]");
      if (!button) return;
      var status = button.dataset.selectStatus;
      section.querySelectorAll("[data-select-status]").forEach(function (item) {
        item.classList.toggle("is-active", item === button);
      });
      demos[0].classList.toggle("is-disabled", status === "disabled");
      demos[0].classList.toggle("is-error", status === "error");
      demos[0].querySelector(".oa-select-arrow").disabled = status === "disabled";
      demos[0].querySelector(".oa-error-text").textContent =
        status === "error" ? "异常选项，请重新选择" : "";
      if (status === "disabled") {
        demos[0].classList.remove("is-open");
        demos[0].querySelector(".oa-select-panel").hidden = true;
      }
    });
  }

  function normalizeDateIcons() {
    var section = document.getElementById("date-picker");
    if (!section) return;
    var icons = section.querySelectorAll(
      '[data-lucide="calendar"], [class*="calendar-icon"], [class*="date-icon"], ' +
      '[aria-label*="calendar" i], [aria-label*="日期"]'
    );
    icons.forEach(function (icon) {
      // oa2 组件自带图标定位与右侧留白（无值 38px / 有值 52px，保证图标与结束日期字段最小间隔 8px），禁止覆盖
      if (icon.closest && icon.closest(".oa2-control, .oa2-trigger")) return;
      var parent = icon.parentElement;
      while (parent && parent !== section) {
        var rect = parent.getBoundingClientRect();
        if (rect.width >= 120 && rect.height <= 48) {
          parent.style.position = "relative";
          // 仅在原有右侧留白不足时补齐，避免把更大的留白压小
          if (parseFloat(window.getComputedStyle(parent).paddingRight) < 32) {
            parent.style.paddingRight = "32px";
          }
          break;
        }
        parent = parent.parentElement;
      }
    });
  }

  function init() {
    upgradeTimePicker();
    upgradeSelect();
    normalizeDateIcons();
  }

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".oa-picker-demo, .oa-select-demo")) closeOtherPanels(null);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  window.addEventListener("load", function () {
    requestAnimationFrame(init);
  });
})();
