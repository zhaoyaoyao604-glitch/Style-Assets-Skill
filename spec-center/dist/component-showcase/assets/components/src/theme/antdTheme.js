/**
 * 南方基金智慧办公 — Ant Design v4.6 兼容说明。
 *
 * AntD v4.6 不支持 v5 的 token / cssVar / hashed / algorithm API。
 * 当前项目通过以下方式使用官方 npm 包：
 * 1. 入口引入 antd/dist/antd.css，保留 v4.6 原生组件结构和交互动效。
 * 2. ThemeProvider 只使用 v4.6 ConfigProvider 支持的 locale、componentSize。
 * 3. 南方视觉风格通过 design-tokens.css 与 antd-overrides.css 覆盖稳定类名。
 */
export const antdV46Brand = {
  primaryColor: '#d68e10',
  successColor: '#00B42A',
  warningColor: '#FF7D00',
  errorColor: '#F53F3F',
};
