import React from 'react';
import { Tag } from 'antd';
import './AppTag.css';

/**
 * AppTag — 南方基金智慧办公标签封装
 *
 * @param {string} variant - basic | strong | outline
 * @param {string} color   - blue | cyan | gray | purple | green | red | orange | yellow | magenta | lightblue
 * @param {string} size    - sm | md | lg
 * @param {boolean} closable - 可删除
 * @param {boolean} addable  - 可添加（显示 + 按钮样式）
 * @param {boolean} top      - TOP 渐变标签
 * @param {function} onClose
 * @param {string} className
 */
export default function AppTag({
  variant = 'basic',
  color = 'blue',
  size = 'md',
  closable = false,
  addable = false,
  top = false,
  onClose,
  className = '',
  children,
  ...rest
}) {
  // TOP 渐变标签
  if (top) {
    return (
      <Tag className={`app-tag app-tag--top app-tag--${size} ${className}`} {...rest}>
        TOP
      </Tag>
    );
  }

  // 可添加标签
  if (addable) {
    return (
      <Tag className={`app-tag app-tag--addable app-tag--${size} ${className}`} {...rest}>
        <span className="app-tag__plus">+</span> 新增
      </Tag>
    );
  }

  const cls = [
    'app-tag',
    `app-tag--${variant === 'solid' ? 'strong' : variant === 'outlined' ? 'outline' : variant}`,
    `app-tag--${color}`,
    `app-tag--${size}`,
    closable ? 'app-tag--closable' : 'app-tag--no-close',
    className,
  ].filter(Boolean).join(' ');

  return (
    <Tag
      closable={closable}
      onClose={onClose}
      className={cls}
      {...rest}
    >
      {children}
    </Tag>
  );
}
