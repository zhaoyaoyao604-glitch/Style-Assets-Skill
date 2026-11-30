(function () {
  "use strict";

  if (window.__oaPickerSelectFinal) return;
  window.__oaPickerSelectFinal = true;

  var OPEN_POPUP = null;
  var CONTROL_SELECTOR =
    ".ant-picker,.ant-select-selector,.ds-live-select,.ds-select,.ds-picker," +
    "[class*='picker-trigger'],[class*='select-trigger'],[class*='select-shell']";

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function closeOpenPopup(except) {
    if (!OPEN_POPUP || OPEN_POPUP === except) return;
    OPEN_POPUP.hidden = true;
    var owner = OPEN_POPUP.__owner;
    if (owner) owner.setAttribute("aria-expanded", "false");
    OPEN_POPUP = null;
  }

  function controlFor(node, root) {
    var control = node.closest(CONTROL_SELECTOR);
    if (control && root.contains(control)) return control;
    var current = node.parentElement;
    for (var i = 0; current && current !== root && i < 4; i += 1) {
      if (
        current.querySelector("input") &&
        current.getBoundingClientRect().width <=
          Math.max(node.getBoundingClientRect().width + 80, 420)
      ) {
        return current;
      }
      current = current.parentElement;
    }
    return node.parentElement;
  }

  function iconFor(control, kind) {
    var candidates = Array.prototype.slice.call(
      control.querySelectorAll(
        "button,[role='button'],svg,[class*='icon'],[class*='suffix'],[class*='arrow']"
      )
    );
    var matcher =
      kind === "date"
        ? /calendar|date|日历/
        : kind === "time"
          ? /clock|time|时间|闹钟/
          : /arrow|caret|down|expand|三角/;
    var matched = candidates.filter(function (candidate) {
      var signature = [
        candidate.className && candidate.className.baseVal
          ? candidate.className.baseVal
          : candidate.className,
        candidate.getAttribute("aria-label"),
        candidate.getAttribute("title"),
        candidate.textContent
      ]
        .filter(Boolean)
        .join(" ");
      return matcher.test(signature);
    });
    return matched[matched.length - 1] || candidates[candidates.length - 1] || null;
  }

  function normalizeIcon(icon, control) {
    if (!icon) return null;
    var clickable = icon.closest("button,[role='button'],span,div") || icon;
    if (clickable === control || !control.contains(clickable)) clickable = icon;
    clickable.classList.add("oa-final-trigger-icon");
    clickable.setAttribute("role", "button");
    clickable.setAttribute("tabindex", "0");
    return clickable;
  }

  function isDisabled(control, input) {
    return Boolean(
      input.disabled ||
        control.getAttribute("aria-disabled") === "true" ||
        control.classList.contains("ant-picker-disabled") ||
        control.classList.contains("ant-select-disabled") ||
        control.classList.contains("is-disabled")
    );
  }

  function dispatchValue(input) {
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function timeValues(input) {
    var match = String(input.value || "").match(
      /^(\d{1,2})(?::(\d{1,2}))?(?::(\d{1,2}))?/
    );
    return match
      ? [
          Math.min(23, Number(match[1]) || 0),
          Math.min(59, Number(match[2]) || 0),
          Math.min(59, Number(match[3]) || 0)
        ]
      : [0, 0, 0];
  }

  function buildTimePopup(control, input) {
    var popup = document.createElement("div");
    popup.className = "oa-final-popup";
    popup.hidden = true;
    popup.__owner = control;

    var columns = document.createElement("div");
    columns.className = "oa-final-time-columns";
    popup.appendChild(columns);

    var draft = timeValues(input);
    [24, 60, 60].forEach(function (limit, columnIndex) {
      var column = document.createElement("div");
      column.className = "oa-final-time-column";
      column.setAttribute(
        "aria-label",
        ["小时", "分钟", "秒"][columnIndex]
      );
      for (var value = 0; value < limit; value += 1) {
        var option = document.createElement("button");
        option.type = "button";
        option.className = "oa-final-time-option";
        option.textContent = pad(value);
        option.dataset.value = String(value);
        option.addEventListener("click", function (event) {
          var button = event.currentTarget;
          draft[columnIndex] = Number(button.dataset.value);
          Array.prototype.forEach.call(
            column.querySelectorAll(".oa-final-time-option"),
            function (item) {
              item.classList.toggle("is-selected", item === button);
            }
          );
        });
        column.appendChild(option);
      }
      columns.appendChild(column);
    });

    var footer = document.createElement("div");
    footer.className = "oa-final-time-footer";
    var now = document.createElement("button");
    now.type = "button";
    now.className = "oa-final-time-now";
    now.textContent = "此刻";
    now.addEventListener("click", function () {
      var current = new Date();
      draft = [current.getHours(), current.getMinutes(), current.getSeconds()];
      syncTimeSelection(popup, draft);
    });

    var confirm = document.createElement("button");
    confirm.type = "button";
    confirm.className = "oa-final-time-confirm";
    confirm.textContent = "确定";
    confirm.addEventListener("click", function () {
      input.value = draft.map(pad).join(":");
      dispatchValue(input);
      popup.hidden = true;
      control.setAttribute("aria-expanded", "false");
      if (OPEN_POPUP === popup) OPEN_POPUP = null;
    });
    footer.appendChild(now);
    footer.appendChild(confirm);
    popup.appendChild(footer);
    control.appendChild(popup);
    return popup;
  }

  function syncTimeSelection(popup, values) {
    Array.prototype.forEach.call(
      popup.querySelectorAll(".oa-final-time-column"),
      function (column, columnIndex) {
        Array.prototype.forEach.call(
          column.querySelectorAll(".oa-final-time-option"),
          function (option) {
            var selected = Number(option.dataset.value) === values[columnIndex];
            option.classList.toggle("is-selected", selected);
            if (selected) option.scrollIntoView({ block: "center" });
          }
        );
      }
    );
  }

  function enhanceTimePicker() {
    var root = document.getElementById("time-picker");
    if (!root) return;
    var inputs = Array.prototype.filter.call(
      root.querySelectorAll("input"),
      function (input) {
        if (input.closest(".ant-picker")) return false;
        return (
          /时间/.test(input.placeholder || "") ||
          /^\d{1,2}:\d{2}/.test(input.value || "")
        );
      }
    );

    inputs.forEach(function (input) {
      var control = controlFor(input, root);
      if (!control || control.dataset.oaFinalTime) return;
      var icon = normalizeIcon(iconFor(control, "time"), control);
      if (!icon) return;

      control.dataset.oaFinalTime = "true";
      control.classList.add("oa-final-control");
      control.setAttribute("aria-expanded", "false");
      if (isDisabled(control, input)) control.classList.add("is-disabled");
      var popup = buildTimePopup(control, input);

      function toggle(event) {
        event.preventDefault();
        event.stopPropagation();
        if (isDisabled(control, input)) return;
        closeOpenPopup(popup);
        popup.hidden = !popup.hidden;
        control.setAttribute("aria-expanded", String(!popup.hidden));
        if (!popup.hidden) {
          OPEN_POPUP = popup;
          syncTimeSelection(popup, timeValues(input));
        } else if (OPEN_POPUP === popup) {
          OPEN_POPUP = null;
        }
      }

      icon.addEventListener("click", toggle);
      icon.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") toggle(event);
      });

      input.addEventListener(
        "click",
        function (event) {
          event.stopPropagation();
        },
        true
      );
    });
  }

  function enhanceDatePicker() {
    var root = document.getElementById("date-picker");
    if (!root) return;
    Array.prototype.forEach.call(root.querySelectorAll("input"), function (input) {
      if (
        !/日期|月份|年份|季度/.test(input.placeholder || "") &&
        !/^\d{4}-\d{2}/.test(input.value || "")
      ) {
        return;
      }
      var control = controlFor(input, root);
      if (!control || control.dataset.oaFinalDate) return;
      var icon = normalizeIcon(iconFor(control, "date"), control);
      if (!icon) return;
      control.dataset.oaFinalDate = "true";
      control.classList.add("oa-final-control");
      if (isDisabled(control, input)) control.classList.add("is-disabled");
    });
  }

  function currentSelectLabel(control, input) {
    if (input && input.value) return input.value;
    var text = control.textContent.replace(/\s+/g, " ").trim();
    return text || "请选择";
  }

  function optionSet(control) {
    var text = control.textContent;
    if (/城市|深圳|北京/.test(text)) return ["北京", "上海", "深圳", "广州"];
    return ["选项一", "选项二", "选项三", "选项禁用"];
  }

  function buildSelectPopup(control, input, multiple) {
    var popup = document.createElement("div");
    popup.className = "oa-final-popup";
    popup.hidden = true;
    popup.__owner = control;

    var selected = multiple
      ? Array.prototype.map.call(
          control.querySelectorAll(
            ".ant-select-selection-item,[class*='tag'],[class*='selection-item']"
          ),
          function (item) {
            return item.textContent.replace(/[×✕]/g, "").trim();
          }
        )
      : [currentSelectLabel(control, input)];

    optionSet(control).forEach(function (label, index) {
      var option = document.createElement("button");
      option.type = "button";
      option.className = "oa-final-option";
      option.dataset.value = label;
      option.setAttribute("aria-disabled", String(index === 3));
      if (multiple) {
        var check = document.createElement("span");
        check.className = "oa-final-option-check";
        option.appendChild(check);
      }
      option.appendChild(document.createTextNode(label));
      option.classList.toggle("is-selected", selected.indexOf(label) >= 0);
      option.addEventListener("click", function () {
        if (option.getAttribute("aria-disabled") === "true") return;
        if (multiple) {
          option.classList.toggle("is-selected");
          control.dispatchEvent(
            new CustomEvent("oa:select-change", {
              bubbles: true,
              detail: {
                values: Array.prototype.filter
                  .call(popup.querySelectorAll(".oa-final-option"), function (item) {
                    return item.classList.contains("is-selected");
                  })
                  .map(function (item) {
                    return item.dataset.value;
                  })
              }
            })
          );
          return;
        }
        if (input) {
          input.value = label;
          dispatchValue(input);
        } else {
          var display = control.querySelector(
            ".ant-select-selection-item,[class*='selection-item'],[class*='placeholder']"
          );
          if (display) display.textContent = label;
        }
        Array.prototype.forEach.call(
          popup.querySelectorAll(".oa-final-option"),
          function (item) {
            item.classList.toggle("is-selected", item === option);
          }
        );
        popup.hidden = true;
        control.setAttribute("aria-expanded", "false");
        if (OPEN_POPUP === popup) OPEN_POPUP = null;
      });
      popup.appendChild(option);
    });
    control.appendChild(popup);
    return popup;
  }

  function enhanceSelect() {
    var root = document.getElementById("select");
    if (!root) return;
    var candidates = Array.prototype.slice.call(
      root.querySelectorAll(
        ".ant-select,.ds-live-select,.ds-select,[class*='select-trigger'],[class*='select-shell']"
      )
    );
    candidates.forEach(function (container) {
      var input = container.querySelector("input");
      var control = input ? controlFor(input, root) : container;
      if (!control || control.dataset.oaFinalSelect) return;
      var icon = normalizeIcon(iconFor(control, "select"), control);
      if (!icon) return;

      var multiple =
        container.classList.contains("ant-select-multiple") ||
        /multiple|多选|tag/i.test(container.className);
      control.dataset.oaFinalSelect = "true";
      control.classList.add("oa-final-control");
      if (/light|轻量|inline/i.test(container.className + container.textContent)) {
        control.classList.add("oa-final-light");
      }
      control.setAttribute("aria-expanded", "false");
      if (isDisabled(control, input || {})) control.classList.add("is-disabled");
      var popup = buildSelectPopup(control, input, multiple);

      function toggle(event) {
        event.preventDefault();
        event.stopPropagation();
        if (control.classList.contains("is-disabled")) return;
        closeOpenPopup(popup);
        popup.hidden = !popup.hidden;
        control.setAttribute("aria-expanded", String(!popup.hidden));
        OPEN_POPUP = popup.hidden ? null : popup;
      }

      icon.addEventListener("click", toggle);
      icon.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") toggle(event);
      });
    });
  }

  function initialize() {
    enhanceTimePicker();
    enhanceDatePicker();
    enhanceSelect();
  }

  document.addEventListener("click", function (event) {
    if (OPEN_POPUP && !OPEN_POPUP.__owner.contains(event.target)) {
      closeOpenPopup(null);
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeOpenPopup(null);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

  new MutationObserver(function () {
    window.requestAnimationFrame(initialize);
  }).observe(document.documentElement, { childList: true, subtree: true });
})();

