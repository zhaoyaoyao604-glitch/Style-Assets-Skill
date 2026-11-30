import React from 'react';
import { Button } from 'antd';
import './AppButton.css';

/**
 * AppButton — 南方基金智慧办公按钮封装
 *
 * @param {string} variant  - primary | default | outlined | dashed | text | link | danger | danger-outlined | danger-text
 * @param {string} size     - mini | sm | md | lg
 * @param {boolean} circle  - 圆形图标按钮
 * @param {boolean} loading - 加载状态
 * @param {boolean} disabled
 * @param {React.ReactNode} icon
 * @param {string} className
 */
export default function AppButton({
  variant = 'primary',
  size = 'md',
  circle = false,
  loading = false,
  disabled = false,
  icon,
  className = '',
  children,
  ...rest
}) {
  // size → Antd size
  const antdSize = size === 'sm' || size === 'mini' ? 'small'
    : size === 'lg' ? 'large'
    : 'middle';

  // variant → Antd type + danger
  const isDanger = variant.startsWith('danger');
  const antdType =
    variant === 'primary'          ? 'primary'
    : variant === 'outlined'       ? 'default'
    : variant === 'dashed'         ? 'dashed'
    : variant === 'text'           ? 'text'
    : variant === 'link'           ? 'link'
    : variant === 'danger'         ? 'primary'
    : variant === 'danger-outlined'? 'default'
    : variant === 'danger-text'    ? 'text'
    : 'default';

  const cls = [
    'app-btn',
    `app-btn--${variant}`,
    `app-btn--${size}`,
    circle ? 'app-btn--circle' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <Button
      type={antdType}
      danger={isDanger}
      size={antdSize}
      loading={loading}
      disabled={disabled}
      icon={icon}
      shape={circle ? 'circle' : undefined}
      className={cls}
      {...rest}
    >
      {!circle && children}
    </Button>
  );
}
