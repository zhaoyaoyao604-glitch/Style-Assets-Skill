import React from 'react';
import './AppStatistic.css';

/**
 * AppStatistic — 南方基金智慧办公统计卡片封装
 *
 * @param {string} title        - 指标名称
 * @param {string|number} value - 指标值
 * @param {string} description  - 附属信息/描述
 * @param {string} time         - 更新时间
 * @param {string} cardTitle    - 卡片标题
 * @param {React.ReactNode} icon - 右上角图标
 * @param {React.ReactNode} chart - 图表区域内容
 * @param {string} align        - left | center | right
 * @param {boolean} valueFirst  - 值在上，名称在下（指标居下）
 * @param {string} className
 */
export default function AppStatistic({
  title,
  value,
  description,
  time,
  cardTitle,
  icon,
  chart,
  align = 'left',
  valueFirst = false,
  className = '',
  children,
  ...rest
}) {
  const cls = [
    'app-stat',
    `app-stat--${align}`,
    cardTitle ? 'app-stat--with-header' : '',
    className,
  ].filter(Boolean).join(' ');

  const labelColor = icon ? 'var(--statistic-label-color-icon)' : 'var(--statistic-label-color)';

  return (
    <div className={cls} {...rest}>
      {/* 卡片标题 */}
      {cardTitle && (
        <div className="app-stat__header">
          <span className="app-stat__card-title">{cardTitle}</span>
          {time && <span className="app-stat__time">{time}</span>}
        </div>
      )}

      <div className="app-stat__body">
        {/* 图标 */}
        {icon && <div className="app-stat__icon">{icon}</div>}

        {/* 数据区 */}
        <div className="app-stat__data">
          {valueFirst ? (
            <>
              <div className="app-stat__value">{value}</div>
              <div className="app-stat__label" style={{ color: labelColor }}>{title}</div>
            </>
          ) : (
            <>
              <div className="app-stat__label" style={{ color: labelColor }}>{title}</div>
              <div className="app-stat__value">{value}</div>
            </>
          )}
        </div>

        {/* 图表区 */}
        {chart && <div className="app-stat__chart">{chart}</div>}

        {/* 分隔线 + 描述 */}
        {(description || (!cardTitle && time)) && (
          <>
            <div className="app-stat__divider" />
            <div className="app-stat__footer">
              {description && <span className="app-stat__desc">{description}</span>}
              {!cardTitle && time && <span className="app-stat__time">{time}</span>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
