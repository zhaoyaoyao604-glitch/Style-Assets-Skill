(function () {
  "use strict";

  var section = document.getElementById("date-picker");
  if (!section) return;

  var iconSelector = [
    ".anticon-calendar",
    '[data-icon="calendar"]',
    '[data-lucide="calendar"]',
    "svg.lucide-calendar",
    '[class*="calendar-icon"]',
    '[class*="date-icon"]'
  ].join(",");

  var triggerSelector = [
    ".ant-picker",
    '[role="combobox"]',
    ".ds-date-picker",
    ".date-picker",
    '[class*="date-trigger"]',
    '[class*="picker-trigger"]',
    '[class*="date-input"]'
  ].join(",");

  function findTrigger(icon) {
    var trigger = icon.closest(triggerSelector);
    if (trigger && section.contains(trigger)) return trigger;

    var current = icon.parentElement;
    while (current && current !== section) {
      if (current.querySelector("input")) return current;
      current = current.parentElement;
    }
    return null;
  }

  function findIconButton(icon, trigger) {
    var button = icon.closest(
      'button,[role="button"],.ant-picker-suffix,.picker-suffix,.date-suffix,[class*="calendar-button"]'
    );
    return button && trigger.contains(button) ? button : icon;
  }

  function markDatePickers(root) {
    var scope = root && root.querySelectorAll ? root : section;
    var icons = scope.matches && scope.matches(iconSelector)
      ? [scope]
      : Array.prototype.slice.call(scope.querySelectorAll(iconSelector));

    icons.forEach(function (icon) {
      var trigger = findTrigger(icon);
      if (!trigger) return;

      var iconButton = findIconButton(icon, trigger);
      trigger.classList.add("oa-date-icon-only-trigger");
      iconButton.classList.add("oa-date-calendar-button");
      iconButton.setAttribute("role", "button");
      iconButton.setAttribute("aria-label", "打开日期选择面板");
      if (!iconButton.hasAttribute("tabindex")) iconButton.setAttribute("tabindex", "0");
    });
  }

  function isDisabled(trigger) {
    return (
      trigger.getAttribute("aria-disabled") === "true" ||
      trigger.classList.contains("disabled") ||
      trigger.classList.contains("is-disabled") ||
      !!trigger.querySelector("input:disabled")
    );
  }

  function gateTriggerEvent(event) {
    var trigger = event.target.closest(".oa-date-icon-only-trigger");
    if (!trigger || !section.contains(trigger)) return;

    var iconButton = event.target.closest(".oa-date-calendar-button");
    if (!iconButton || !trigger.contains(iconButton) || isDisabled(trigger)) {
      event.stopPropagation();
      event.stopImmediatePropagation();
    }
  }

  ["pointerdown", "mousedown", "click"].forEach(function (eventName) {
    section.addEventListener(eventName, gateTriggerEvent, true);
  });

  section.addEventListener("keydown", function (event) {
    var iconButton = event.target.closest(".oa-date-calendar-button");
    if (!iconButton || (event.key !== "Enter" && event.key !== " ")) return;

    event.preventDefault();
    iconButton.click();
  });

  markDatePickers(section);

  new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      Array.prototype.forEach.call(mutation.addedNodes, function (node) {
        if (node.nodeType === 1) markDatePickers(node);
      });
    });
  }).observe(section, { childList: true, subtree: true });
})();
