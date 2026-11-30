import React from 'react';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/es/locale/zh_CN';

/**
 * ThemeProvider — Ant Design v4.6 compatible provider.
 *
 * AntD v4.6 does not expose the v5 token theme API, so brand styling is
 * applied through design-tokens.css and antd-overrides.css.
 */
export default function ThemeProvider({ children }) {
  return (
    <ConfigProvider locale={zhCN} componentSize="middle">
      {children}
    </ConfigProvider>
  );
}
