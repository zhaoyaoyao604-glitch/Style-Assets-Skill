(function () {
  var section = document.querySelector("section#select");
  if (!section || document.getElementById("south-oa-searchable-select-demo")) return;

  var options = [
    { value: "智慧办公", label: "智慧办公" },
    { value: "财务服务", label: "财务服务" },
    { value: "人才服务", label: "人才服务" },
    { value: "运营管理", label: "运营管理" },
    { value: "已停用业务", label: "已停用业务", disabled: true }
  ];

  var demo = document.createElement("div");
  demo.id = "south-oa-searchable-select-demo";
  demo.innerHTML =
    '<h3>可搜索选择器</h3>' +
    '<div class="soa-search-select-demo__panel">' +
      '<p class="soa-search-select-demo__hint">输入关键词筛选，选择后回填并收起。</p>' +
      '<div class="soa-search-select" data-search-select>' +
        '<div class="soa-search-select__control">' +
          '<input class="soa-search-select__input" type="text" placeholder="请选择" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="south-oa-searchable-options">' +
          '<div class="soa-search-select__actions">' +
            '<button class="soa-search-select__button soa-search-select__clear" type="button" aria-label="清空选择" hidden>×</button>' +
            '<button class="soa-search-select__button soa-search-select__toggle" type="button" aria-label="展开选项"><span class="soa-search-select__triangle"></span></button>' +
          '</div>' +
        '</div>' +
        '<div class="soa-search-select__popup" id="south-oa-searchable-options" role="listbox" hidden></div>' +
      '</div>' +
    '</div>';

  var anchor = Array.prototype.find.call(section.children, function (node) {
    return /轻量选择器|下拉选项元素/.test(node.textContent || "");
  });
  section.insertBefore(demo, anchor || null);

  var root = demo.querySelector("[data-search-select]");
  var control = root.querySelector(".soa-search-select__control");
  var input = root.querySelector(".soa-search-select__input");
  var popup = root.querySelector(".soa-search-select__popup");
  var toggle = root.querySelector(".soa-search-select__toggle");
  var clear = root.querySelector(".soa-search-select__clear");
  var state = { open: false, value: "", activeIndex: -1 };

  function filteredOptions() {
    var keyword = input.value.trim().toLowerCase();
    return options.filter(function (option) {
      return !keyword || option.label.toLowerCase().indexOf(keyword) !== -1;
    });
  }

  function setOpen(open) {
    state.open = open;
    root.classList.toggle("is-open", open);
    popup.hidden = !open;
    input.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "收起选项" : "展开选项");
    if (!open) state.activeIndex = -1;
    render();
  }

  function selectOption(option) {
    if (!option || option.disabled) return;
    state.value = option.value;
    input.value = option.label;
    clear.hidden = false;
    setOpen(false);
    input.focus();
  }

  function render() {
    var visible = filteredOptions();
    popup.innerHTML = "";
    if (!visible.length) {
      popup.innerHTML = '<div class="soa-search-select__empty">暂无匹配结果</div>';
      return;
    }
    visible.forEach(function (option, index) {
      var item = document.createElement("button");
      item.type = "button";
      item.className = "soa-search-select__option";
      item.textContent = option.label;
      item.disabled = !!option.disabled;
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", String(state.value === option.value));
      if (state.value === option.value) item.classList.add("is-selected");
      if (state.activeIndex === index) item.classList.add("is-active");
      item.addEventListener("click", function () {
        selectOption(option);
      });
      popup.appendChild(item);
    });
  }

  control.addEventListener("click", function (event) {
    if (event.target !== clear && event.target !== toggle && !toggle.contains(event.target)) {
      setOpen(true);
      input.focus();
    }
  });

  input.addEventListener("focus", function () {
    setOpen(true);
  });

  input.addEventListener("input", function () {
    if (input.value !== state.value) state.value = "";
    clear.hidden = !input.value;
    state.activeIndex = -1;
    setOpen(true);
  });

  toggle.addEventListener("click", function (event) {
    event.stopPropagation();
    setOpen(!state.open);
    input.focus();
  });

  clear.addEventListener("click", function (event) {
    event.stopPropagation();
    state.value = "";
    input.value = "";
    clear.hidden = true;
    setOpen(true);
    input.focus();
  });

  input.addEventListener("keydown", function (event) {
    var visible = filteredOptions().filter(function (option) { return !option.disabled; });
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!state.open) setOpen(true);
      var direction = event.key === "ArrowDown" ? 1 : -1;
      state.activeIndex = (state.activeIndex + direction + visible.length) % visible.length;
      render();
    } else if (event.key === "Enter" && state.open) {
      event.preventDefault();
      selectOption(visible[state.activeIndex < 0 ? 0 : state.activeIndex]);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  });

  document.addEventListener("pointerdown", function (event) {
    if (!root.contains(event.target)) setOpen(false);
  });

  render();
})();
