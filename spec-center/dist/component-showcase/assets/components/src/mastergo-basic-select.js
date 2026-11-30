(function () {
  "use strict";

  var OPTION_LABELS = ["选项一", "选项二", "选项三", "选项禁用"];
  var popup = null;
  var trigger = null;
  var valueNode = null;
  var selectedValue = "";

  function isVisible(node) {
    var rect = node.getBoundingClientRect();
    var style = window.getComputedStyle(node);
    return rect.width >= 120 && rect.height >= 24 && style.display !== "none" && style.visibility !== "hidden";
  }

  function findBasicTrigger(section) {
    var selectors = [
      "[role='combobox']",
      ".ds-live-select",
      ".ds-select",
      ".select-trigger",
      ".ds-live-clickable",
      "button"
    ];
    var nodes = Array.prototype.slice.call(section.querySelectorAll(selectors.join(",")));
    return nodes.find(function (node) {
      var label = (node.textContent || "").trim();
      var rect = node.getBoundingClientRect();
      return isVisible(node) &&
        rect.height <= 52 &&
        /^(请选择|示例文字)$/.test(label) &&
        !node.closest(".south-basic-select-popup");
    });
  }

  function closePopup() {
    if (popup) {
      popup.remove();
      popup = null;
    }
    if (trigger) {
      trigger.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    }
  }

  function positionPopup() {
    if (!popup || !trigger) return;
    var rect = trigger.getBoundingClientRect();
    popup.style.left = rect.left + "px";
    popup.style.top = rect.bottom + 2 + "px";
    popup.style.width = rect.width + "px";
    popup.style.setProperty("--south-select-radius", window.getComputedStyle(trigger).borderRadius);
  }

  function commitValue(label) {
    selectedValue = label;
    valueNode.textContent = label;
    valueNode.classList.remove("is-placeholder");
    trigger.setAttribute("data-value", label);
    trigger.dispatchEvent(new CustomEvent("change", {
      bubbles: true,
      detail: { value: label }
    }));
    closePopup();
    trigger.focus();
  }

  function openPopup() {
    if (!trigger || trigger.classList.contains("is-disabled")) return;
    if (popup) {
      closePopup();
      return;
    }

    popup = document.createElement("div");
    popup.className = "south-basic-select-popup";
    popup.setAttribute("role", "listbox");
    OPTION_LABELS.forEach(function (label, index) {
      var option = document.createElement("div");
      option.className = "south-basic-select-option";
      option.textContent = label;
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", label === selectedValue ? "true" : "false");
      if (label === selectedValue) option.classList.add("is-selected");
      if (index === OPTION_LABELS.length - 1) {
        option.classList.add("is-disabled");
        option.setAttribute("aria-disabled", "true");
      } else {
        option.addEventListener("click", function (event) {
          event.stopPropagation();
          commitValue(label);
        });
      }
      popup.appendChild(option);
    });

    document.body.appendChild(popup);
    trigger.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    positionPopup();
  }

  function initialize() {
    if (trigger && document.body.contains(trigger)) return true;
    var section = document.getElementById("select");
    if (!section) return false;
    var candidate = findBasicTrigger(section);
    if (!candidate) return false;

    trigger = candidate;
    var radius = window.getComputedStyle(trigger).borderRadius || "4px";
    var initialLabel = (trigger.textContent || "").trim();
    trigger.classList.add("south-basic-select-live");
    trigger.style.setProperty("--south-select-radius", radius);
    trigger.setAttribute("role", "combobox");
    trigger.setAttribute("tabindex", "0");
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    trigger.innerHTML = "";

    valueNode = document.createElement("span");
    valueNode.className = "south-basic-select__value is-placeholder";
    valueNode.textContent = initialLabel || "请选择";
    trigger.appendChild(valueNode);

    var arrow = document.createElement("span");
    arrow.className = "south-basic-select__arrow";
    arrow.setAttribute("aria-hidden", "true");
    trigger.appendChild(arrow);

    trigger.addEventListener("click", function (event) {
      event.stopPropagation();
      openPopup();
    });
    trigger.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
        event.preventDefault();
        openPopup();
      } else if (event.key === "Escape") {
        closePopup();
      }
    });
    return true;
  }

  document.addEventListener("click", closePopup);
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closePopup();
  });
  window.addEventListener("resize", positionPopup);
  window.addEventListener("scroll", positionPopup, true);
  window.addEventListener("hashchange", function () {
    window.setTimeout(initialize, 50);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

  var attempts = 0;
  var retry = window.setInterval(function () {
    attempts += 1;
    if (initialize() || attempts >= 20) window.clearInterval(retry);
  }, 250);
})();
