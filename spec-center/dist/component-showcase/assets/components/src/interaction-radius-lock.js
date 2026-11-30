(function installInteractionRadiusLock() {
  'use strict';

  var interactiveSelector = [
    'button',
    'input',
    'textarea',
    'select',
    'a[href]',
    '[role="button"]',
    '[role="tab"]',
    '[role="menuitem"]',
    '[role="option"]',
    '[role="checkbox"]',
    '[role="radio"]',
    '[role="switch"]',
    '[role="slider"]',
    '[aria-haspopup]',
    '[aria-selected]',
    '[aria-expanded]',
    '[aria-pressed]',
    '.ds-live-clickable',
    '.ds-live-input',
    '.ds-live-select',
    '.ds-live-button',
    '.ds-live-switch',
    '.ds-live-slider',
    '.ds-live-tab',
    '.ds-live-tag',
    '.ds-live-popup',
    '.ds-dropdown',
    '.ds-select',
    '.ds-picker',
    '.ant-btn',
    '.ant-input',
    '.ant-input-affix-wrapper',
    '.ant-input-number',
    '.ant-select-selector',
    '.ant-picker',
    '.ant-switch',
    '.ant-slider',
    '.ant-tabs-tab',
    '.ant-menu-item',
    '.ant-pagination-item',
    '.ant-dropdown-menu',
    '.ant-select-dropdown',
    '.ant-picker-dropdown'
  ].join(',');

  function lockRadius(element) {
    if (!(element instanceof Element) || element.hasAttribute('data-oa-radius-locked')) {
      return;
    }

    var style = window.getComputedStyle(element);
    element.style.setProperty('--oa-radius-top-left', style.borderTopLeftRadius);
    element.style.setProperty('--oa-radius-top-right', style.borderTopRightRadius);
    element.style.setProperty('--oa-radius-bottom-right', style.borderBottomRightRadius);
    element.style.setProperty('--oa-radius-bottom-left', style.borderBottomLeftRadius);
    element.setAttribute('data-oa-radius-locked', '');
  }

  function lockTree(root) {
    if (!(root instanceof Element)) {
      return;
    }

    if (root.matches(interactiveSelector)) {
      lockRadius(root);
    }

    root.querySelectorAll(interactiveSelector).forEach(lockRadius);
  }

  function lockEventTarget(event) {
    if (!(event.target instanceof Element)) {
      return;
    }

    var target = event.target.closest(interactiveSelector);
    if (target) {
      lockRadius(target);
    }
  }

  function start() {
    lockTree(document.documentElement);

    document.addEventListener('pointerover', lockEventTarget, true);
    document.addEventListener('pointerdown', lockEventTarget, true);
    document.addEventListener('focusin', lockEventTarget, true);

    new MutationObserver(function handleMutations(mutations) {
      mutations.forEach(function lockAddedNodes(mutation) {
        mutation.addedNodes.forEach(lockTree);
      });
    }).observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
