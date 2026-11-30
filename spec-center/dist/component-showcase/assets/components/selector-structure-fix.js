(() => {
  const sectionIds = ["select", "cascader", "time-picker", "date-picker"];
  const shellSelector = [
    ".ant-select-selector",
    ".ant-picker",
    "[role='combobox']",
    "input[type='text']",
    "input:not([type])"
  ].join(",");
  const iconSelector = [
    ".ant-select-arrow",
    ".ant-select-clear",
    ".ant-picker-suffix",
    ".ant-picker-clear",
    "[class*='suffix']",
    "[class*='arrow']",
    "[class*='calendar']",
    "[class*='clock']",
    "[class*='clear']",
    "[class*='close']"
  ].join(",");

  const visible = (element) => {
    if (!(element instanceof HTMLElement)) return false;
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    return rect.width > 0 && rect.height > 0 && style.display !== "none" && style.visibility !== "hidden";
  };

  const findShell = (node, section) => {
    let current = node instanceof HTMLInputElement ? node.parentElement : node;
    while (current && current !== section) {
      const rect = current.getBoundingClientRect();
      if (rect.width >= 120 && rect.width <= 720 && rect.height >= 24 && rect.height <= 64) {
        return current;
      }
      current = current.parentElement;
    }
    return null;
  };

  const markRightIcons = (shell) => {
    const shellRect = shell.getBoundingClientRect();
    const candidates = [...shell.querySelectorAll(iconSelector)]
      .filter(visible)
      .filter((item) => {
        const rect = item.getBoundingClientRect();
        return rect.width <= 32 && rect.height <= 32 && shellRect.right - rect.right < 52;
      })
      .sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right);

    candidates.forEach((item) => {
      const name = `${item.className || ""} ${item.getAttribute("aria-label") || ""} ${item.getAttribute("title") || ""}`;
      item.classList.remove("soa-control-icon", "soa-control-clear");
      item.classList.add(/clear|close|remove|delete|清除|删除/i.test(name) ? "soa-control-clear" : "soa-control-icon");
    });
  };

  const normalizeSelection = (section, shell) => {
    if (section.id !== "select" && section.id !== "cascader") return;

    const valueContainer = shell.querySelector(
      ".ant-select-selection-overflow, .ant-select-selection-wrap, [class*='selection-overflow'], [class*='selected-values'], [class*='tag-list']"
    );
    if (valueContainer) valueContainer.classList.add("soa-selection-values");

    shell.querySelectorAll(".ant-select-selection-item, [class*='selection-item'], [class*='selected-tag']").forEach((item) => {
      item.classList.add("soa-selection-item");
    });
    shell.querySelectorAll(".ant-select-selection-item-content, [class*='tag-label']").forEach((item) => {
      item.classList.add("soa-selection-item-label");
    });
    shell.querySelectorAll(".ant-select-selection-item-remove, [class*='tag-remove'], [class*='remove-tag']").forEach((item) => {
      item.classList.add("soa-selection-item-remove");
    });
  };

  const enhanceSection = (section) => {
    const shells = new Set();
    section.querySelectorAll(shellSelector).forEach((node) => {
      const shell = findShell(node, section);
      if (shell) shells.add(shell);
    });

    shells.forEach((shell) => {
      shell.classList.add("soa-control-shell");
      markRightIcons(shell);
      normalizeSelection(section, shell);
    });
  };

  let queued = false;
  const enhance = () => {
    queued = false;
    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) enhanceSection(section);
    });
  };
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(enhance);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", enhance, { once: true });
  } else {
    enhance();
  }

  new MutationObserver(schedule).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class", "style", "aria-expanded"]
  });
})();
