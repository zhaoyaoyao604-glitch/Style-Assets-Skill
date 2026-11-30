(function () {
  "use strict";

  var boundSwatches = new WeakSet();
  var tooltip = null;

  function normalizeText(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
  }

  function rgbToHex(color) {
    var match = String(color || "").match(
      /rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)(?:\s*,\s*([\d.]+))?\s*\)/i
    );
    if (!match || (match[4] !== undefined && Number(match[4]) === 0)) {
      return "";
    }

    return (
      "#" +
      [match[1], match[2], match[3]]
        .map(function (channel) {
          return Math.max(0, Math.min(255, Math.round(Number(channel))))
            .toString(16)
            .padStart(2, "0");
        })
        .join("")
        .toUpperCase()
    );
  }

  function getBackgroundHex(element) {
    return rgbToHex(window.getComputedStyle(element).backgroundColor);
  }

  function hasVisibleBackground(element) {
    var rect = element.getBoundingClientRect();
    if (
      rect.width < 24 ||
      rect.width > 220 ||
      rect.height < 20 ||
      rect.height > 140 ||
      rect.width * rect.height > 28000
    ) {
      return false;
    }

    return Boolean(getBackgroundHex(element));
  }

  function getSwatches(scope) {
    var elements = Array.from(scope.querySelectorAll("div, span, li, button"));
    return elements.filter(function (element) {
      if (
        element.closest("a, input, textarea, select") ||
        !hasVisibleBackground(element)
      ) {
        return false;
      }

      return !Array.from(element.children).some(hasVisibleBackground);
    });
  }

  function findPaletteScope(root) {
    var labels = Array.from(root.querySelectorAll("h1, h2, h3, h4, h5, p, div, span"));
    var label = labels.find(function (element) {
      return (
        normalizeText(element.textContent).indexOf("全色系集合") !== -1 &&
        element.children.length <= 4
      );
    });

    if (!label) {
      return null;
    }

    var current = label;
    for (var level = 0; current && current !== root && level < 7; level += 1) {
      var sibling = current.nextElementSibling;
      if (sibling && getSwatches(sibling).length >= 5) {
        return sibling;
      }

      if (getSwatches(current).length >= 8) {
        return current;
      }
      current = current.parentElement;
    }

    return null;
  }

  function normalizeToken(value) {
    var match = normalizeText(value).match(
      /\b(Brand|Neutral|Err|Error|Warn|Warning|Succ|Success|G)[\s_-]*(\d+)\b/i
    );
    if (!match) {
      return "";
    }

    var prefixes = {
      brand: "Brand",
      neutral: "Neutral",
      err: "Err",
      error: "Err",
      warn: "Warn",
      warning: "Warn",
      succ: "Succ",
      success: "Succ",
      g: "G"
    };
    return prefixes[match[1].toLowerCase()] + "-" + match[2];
  }

  function inferPrefix(element) {
    var current = element;
    for (var level = 0; current && level < 5; level += 1) {
      var text = normalizeText(current.textContent).toLowerCase();
      if (text.indexOf("brand") !== -1 || text.indexOf("主色") !== -1) {
        return "Brand";
      }
      if (text.indexOf("neutral") !== -1 || text.indexOf("中性色") !== -1) {
        return "G";
      }
      if (text.indexOf("error") !== -1 || text.indexOf("错误") !== -1) {
        return "Err";
      }
      if (text.indexOf("warning") !== -1 || text.indexOf("警告") !== -1) {
        return "Warn";
      }
      if (text.indexOf("success") !== -1 || text.indexOf("成功") !== -1) {
        return "Succ";
      }
      current = current.parentElement;
    }
    return "Color";
  }

  function getTokenName(element, swatches) {
    var sources = [
      element.dataset.token,
      element.dataset.name,
      element.getAttribute("aria-label"),
      element.getAttribute("title"),
      element.textContent,
      element.parentElement && element.parentElement.textContent
    ];

    for (var index = 0; index < sources.length; index += 1) {
      var token = normalizeToken(sources[index]);
      if (token) {
        return token;
      }
    }

    var prefix = inferPrefix(element);
    var siblings = swatches.filter(function (swatch) {
      return swatch.parentElement === element.parentElement;
    });
    var position = siblings.indexOf(element);
    if (position < 0) {
      position = swatches.indexOf(element);
    }
    return prefix + "-" + (position + 1);
  }

  function ensureTooltip() {
    if (tooltip) {
      return tooltip;
    }

    var style = document.createElement("style");
    style.textContent =
      ".ds-color-token-tooltip{" +
      "position:fixed;z-index:10000;display:none;pointer-events:none;" +
      "min-width:132px;padding:8px 10px;border-radius:4px;" +
      "background:#1F2733;color:#FFFFFF;box-shadow:0 4px 12px rgba(31,39,51,.18);" +
      "font-size:12px;line-height:18px;letter-spacing:0;" +
      "}" +
      ".ds-color-token-tooltip__token{font-weight:500;}" +
      ".ds-color-token-tooltip__value{color:#DFE2E8;font-weight:400;}";
    document.head.appendChild(style);

    tooltip = document.createElement("div");
    tooltip.className = "ds-color-token-tooltip";
    tooltip.setAttribute("role", "tooltip");
    document.body.appendChild(tooltip);
    return tooltip;
  }

  function placeTooltip(event) {
    if (!tooltip || tooltip.style.display === "none") {
      return;
    }

    var gap = 12;
    var left = event.clientX + gap;
    var top = event.clientY + gap;
    var rect = tooltip.getBoundingClientRect();
    if (left + rect.width > window.innerWidth - 8) {
      left = event.clientX - rect.width - gap;
    }
    if (top + rect.height > window.innerHeight - 8) {
      top = event.clientY - rect.height - gap;
    }
    tooltip.style.left = Math.max(8, left) + "px";
    tooltip.style.top = Math.max(8, top) + "px";
  }

  function bindPalette() {
    var root = document.getElementById("color") || document;
    var scope = findPaletteScope(root);
    if (!scope) {
      return;
    }

    var swatches = getSwatches(scope);
    if (swatches.length < 5) {
      return;
    }

    swatches.forEach(function (swatch) {
      if (boundSwatches.has(swatch)) {
        return;
      }
      boundSwatches.add(swatch);

      swatch.addEventListener("mouseenter", function (event) {
        var color = getBackgroundHex(swatch);
        if (!color) {
          return;
        }
        var tip = ensureTooltip();
        tip.innerHTML =
          '<div class="ds-color-token-tooltip__token">' +
          getTokenName(swatch, swatches) +
          '</div><div class="ds-color-token-tooltip__value">' +
          color +
          "</div>";
        tip.style.display = "block";
        placeTooltip(event);
      });
      swatch.addEventListener("mousemove", placeTooltip);
      swatch.addEventListener("mouseleave", function () {
        if (tooltip) {
          tooltip.style.display = "none";
        }
      });
    });
  }

  /* 集合色面板（#collection 全色系集合）：行标签 + 列序号推导 token 名 */
  var COLLECTION_PREFIXES = {
    brand: "Brand",
    neutral: "G",
    error: "Error",
    warning: "Warning",
    success: "Success",
    yellow: "Yellow",
    lime: "Lime",
    cyan: "Cyan",
    purple: "Purple",
    bluevlt: "BlueViolet",
    ltblue: "LightBlue",
    magenta: "Magenta"
  };

  function bindCollection() {
    var section = document.getElementById("collection");
    if (!section) {
      return;
    }

    var grids = section.querySelectorAll('div[style*="grid-template-columns:repeat(10"]');
    Array.prototype.forEach.call(grids, function (grid) {
      var row = grid.parentElement;
      var labelNode = row && row.firstElementChild;
      var prefix =
        COLLECTION_PREFIXES[normalizeText(labelNode && labelNode.textContent).toLowerCase()];
      if (!prefix) {
        return;
      }

      Array.prototype.forEach.call(grid.children, function (cell, index) {
        if (boundSwatches.has(cell)) {
          return;
        }
        boundSwatches.add(cell);

        /* 优先取已有 title（如 Brand-6 #d68e10）的 token 段；否则由行前缀+列序号推导（中性色 G 从 0 起） */
        var token =
          normalizeText(cell.getAttribute("title")).split(" ")[0] ||
          (prefix === "G" ? "G" + index : prefix + "-" + (index + 1));
        cell.removeAttribute("title"); /* 避免原生 tooltip 与气泡重复 */
        cell.dataset.token = token;

        cell.addEventListener("mouseenter", function (event) {
          var color = getBackgroundHex(cell);
          if (!color) {
            return;
          }
          var tip = ensureTooltip();
          tip.innerHTML =
            '<div class="ds-color-token-tooltip__token">' +
            token +
            '</div><div class="ds-color-token-tooltip__value">' +
            color +
            "</div>";
          tip.style.display = "block";
          placeTooltip(event);
        });
        cell.addEventListener("mousemove", placeTooltip);
        cell.addEventListener("mouseleave", function () {
          if (tooltip) {
            tooltip.style.display = "none";
          }
        });
      });
    });
  }

  function bindAll() {
    bindPalette();
    bindCollection();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindAll, { once: true });
  } else {
    bindAll();
  }

  var observer = new MutationObserver(function () {
    window.clearTimeout(observer.timer);
    observer.timer = window.setTimeout(bindAll, 80);
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
