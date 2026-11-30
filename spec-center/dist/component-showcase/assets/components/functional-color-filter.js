(function () {
  "use strict";

  var allowedLabels = new Set(["err-6", "warn-6", "succ-6"]);
  var functionalLabelPattern = /^(err|warn|succ)-\d+$/i;
  var hiddenClass = "ds-functional-color-hidden";
  var groupClass = "ds-functional-color-group";
  var styleId = "ds-functional-color-filter-style";
  var maxAttempts = 20;
  var attempt = 0;

  function normalizedText(element) {
    return (element.textContent || "").replace(/\s+/g, " ").trim();
  }

  function isFunctionalLabel(element) {
    if (!functionalLabelPattern.test(normalizedText(element))) {
      return false;
    }

    return !Array.from(element.children).some(function (child) {
      return functionalLabelPattern.test(normalizedText(child));
    });
  }

  function labelCount(element) {
    var count = isFunctionalLabel(element) ? 1 : 0;

    return count + Array.from(element.querySelectorAll("*")).filter(isFunctionalLabel).length;
  }

  function locateCard(labelElement) {
    var node = labelElement;

    while (node.parentElement && node.parentElement !== document.body) {
      var parent = node.parentElement;
      var labeledSiblings = Array.from(parent.children).filter(function (child) {
        return labelCount(child) === 1;
      });

      if (labeledSiblings.length >= 2 && labeledSiblings.indexOf(node) !== -1) {
        return {
          card: node,
          group: parent
        };
      }

      node = parent;
    }

    return null;
  }

  function ensureStyle() {
    if (document.getElementById(styleId)) {
      return;
    }

    var style = document.createElement("style");
    style.id = styleId;
    style.textContent =
      "." + hiddenClass + "{display:none!important;}" +
      "." + groupClass + "{justify-content:flex-start!important;}";
    document.head.appendChild(style);
  }

  function filterFunctionalColors() {
    ensureStyle();

    var labels = Array.from(document.body.querySelectorAll("*")).filter(isFunctionalLabel);
    if (!labels.length) {
      return false;
    }

    var resolved = labels.map(function (label) {
      var location = locateCard(label);

      if (!location) {
        return null;
      }

      return {
        label: normalizedText(label).toLowerCase(),
        card: location.card,
        group: location.group
      };
    }).filter(Boolean);

    if (!resolved.length) {
      return false;
    }

    resolved.forEach(function (item) {
      var visible = allowedLabels.has(item.label);
      item.card.classList.toggle(hiddenClass, !visible);
      item.card.setAttribute("aria-hidden", visible ? "false" : "true");
      item.group.classList.add(groupClass);
    });

    return resolved.some(function (item) {
      return allowedLabels.has(item.label);
    });
  }

  function run() {
    attempt += 1;

    if (!filterFunctionalColors() && attempt < maxAttempts) {
      window.setTimeout(run, 100);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else {
    run();
  }
})();
