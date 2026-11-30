(function () {
  "use strict";

  if (window.__southBasicSelectV2Mounted) return;
  window.__southBasicSelectV2Mounted = true;

  var popup = null;
  var activeTrigger = null;
  var options = [
    { value: "选项一", label: "选项一" },
    { value: "选项二", label: "选项二" },
    { value: "选项三", label: "选项三" },
    { value: "选项禁用", label: "选项禁用", disabled: true }
  ];

  function closePopup() {
    if (!activeTrigger) return;
    activeTrigger.classList.remove("is-open");
    activeTrigger.setAttribute("aria-expanded", "false");
    if (popup) popup.hidden = true;
    activeTrigger = null;
  }

  function positionPopup(trigger) {
    if (!popup || popup.hidden) return;
    var rect = trigger.getBoundingClientRect();
    popup.style.left = rect.left + "px";
    popup.style.top = rect.bottom + 2 + "px";
    popup.style.width = rect.width + "px";
    popup.style.setProperty(
      "--south-popup-radius",
      getComputedStyle(trigger).borderRadius
    );
  }

  function selectOption(trigger, option) {
    if (option.disabled) return;
    var valueNode = trigger.querySelector(".south-basic-select-value");
    valueNode.textContent = option.label;
    trigger.dataset.value = option.value;
    trigger.classList.remove("is-placeholder");
    trigger.dispatchEvent(new Event("input", { bubbles: true }));
    trigger.dispatchEvent(new Event("change", { bubbles: true }));
    closePopup();
    trigger.focus();
  }

  function renderPopup(trigger) {
    if (!popup) {
      popup = document.createElement("div");
      popup.className = "south-basic-select-popup";
      popup.setAttribute("role", "listbox");
      popup.hidden = true;
      document.body.appendChild(popup);
    }

    popup.innerHTML = "";
    options.forEach(function (option) {
      var item = document.createElement("div");
      item.className = "south-basic-select-option";
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", trigger.dataset.value === option.value ? "true" : "false");
      item.setAttribute("aria-disabled", option.disabled ? "true" : "false");
      item.textContent = option.label;
      item.addEventListener("mousedown", function (event) {
        event.preventDefault();
      });
      item.addEventListener("click", function () {
        selectOption(trigger, option);
      });
      popup.appendChild(item);
    });
  }

  function openPopup(trigger) {
    if (trigger.getAttribute("aria-disabled") === "true") return;
    if (activeTrigger === trigger) {
      closePopup();
      return;
    }
    closePopup();
    activeTrigger = trigger;
    renderPopup(trigger);
    popup.hidden = false;
    trigger.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    positionPopup(trigger);
  }

  function findBasicPanel(section) {
    var headings = Array.prototype.slice.call(section.querySelectorAll("h1,h2,h3,h4,h5,h6,div,p,span"));
    var heading = headings.find(function (node) {
      return node.childElementCount === 0 && node.textContent.trim() === "常规选择器";
    });
    if (!heading) return section;

    var cursor = heading.nextElementSibling;
    while (cursor) {
      if (cursor.querySelector && cursor.querySelector("button,[role='combobox'],.ds-live-select,.ds-select,.select-trigger")) {
        return cursor;
      }
      cursor = cursor.nextElementSibling;
    }
    return heading.parentElement || section;
  }

  function findTrigger(scope) {
    var candidates = Array.prototype.slice.call(
      scope.querySelectorAll("[role='combobox'],.ds-live-select,.ds-select,.select-trigger,button,.ds-live-clickable")
    );
    return candidates.find(function (node) {
      if (node.classList.contains("south-basic-select-live")) return false;
      var text = node.textContent.replace(/\s+/g, "").trim();
      var rect = node.getBoundingClientRect();
      return (
        (text === "请选择" || text === "示例文字") &&
        rect.width >= 120 &&
        rect.height >= 24 &&
        rect.height <= 52
      );
    });
  }

  function enhance(trigger) {
    if (!trigger || trigger.dataset.southBasicSelectV2 === "true") return true;
    var radius = getComputedStyle(trigger).borderRadius || "4px";
    var disabled =
      trigger.disabled ||
      trigger.getAttribute("aria-disabled") === "true" ||
      trigger.classList.contains("disabled");

    trigger.dataset.southBasicSelectV2 = "true";
    trigger.classList.add("south-basic-select-live", "is-placeholder");
    if (disabled) trigger.classList.add("is-disabled");
    trigger.style.setProperty("--south-select-radius", radius);
    trigger.setAttribute("role", "combobox");
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-disabled", disabled ? "true" : "false");
    if (!trigger.hasAttribute("tabindex")) trigger.tabIndex = disabled ? -1 : 0;
    trigger.innerHTML =
      '<span class="south-basic-select-value">请选择</span>' +
      '<span class="south-basic-select-arrow" aria-hidden="true"></span>';

    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      openPopup(trigger);
    });
    trigger.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
        event.preventDefault();
        openPopup(trigger);
      } else if (event.key === "Escape") {
        closePopup();
      }
    });
    return true;
  }

  function init() {
    var section = document.querySelector("section#select, #select");
    if (!section) return false;
    return enhance(findTrigger(findBasicPanel(section)));
  }

  document.addEventListener("click", function (event) {
    if (
      activeTrigger &&
      !activeTrigger.contains(event.target) &&
      (!popup || !popup.contains(event.target))
    ) {
      closePopup();
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closePopup();
  });
  window.addEventListener("resize", function () {
    if (activeTrigger) positionPopup(activeTrigger);
  });
  window.addEventListener(
    "scroll",
    function () {
      if (activeTrigger) positionPopup(activeTrigger);
    },
    true
  );

  var attempts = 0;
  var timer = window.setInterval(function () {
    attempts += 1;
    if (init() || attempts >= 20) window.clearInterval(timer);
  }, 150);
})();
