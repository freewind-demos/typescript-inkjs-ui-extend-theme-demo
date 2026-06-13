# @inkjs/ui extendTheme Demo

## 简介

演示如何用 `extendTheme(defaultTheme, …)` 定制 `@inkjs/ui` 组件主题，并通过 `ThemeProvider` 注入子树。运行后左右两列对比默认主题与自定义 `cliInkUiTheme`。

## 快速开始

### 环境要求

- Node.js 20+
- pnpm 9+

### 运行

```bash
pnpm install
pnpm start
```

## 注意事项

- 未包在 `ThemeProvider` 内的组件仍使用 `defaultTheme`。
- `extendTheme` 基于 deep merge，只需写要覆盖的 `components` 片段。
- `styles` 里的每个字段都是函数，可读取组件 props 做条件样式（如 `StatusMessage` 的 `variant`）。

## 教程

### 1. 关键概念

`@inkjs/ui` 每个组件拆成 theme 中的 `styles`（视觉）与 `config`（非样式配置，如列表 marker、进度条字符）。`defaultTheme` 汇总全部内置 theme；`extendTheme` 在其上增量覆盖。

### 2. Demo 原理

`theme.ts` 定义品牌色 `CLI_COLORS`，再用 `extendTheme` 改 Spinner 的 `frame`/`label` 颜色，并顺带定制 ProgressBar、UnorderedList、StatusMessage。`index.tsx` 用两个 `ThemeProvider` 并排渲染同一组组件，直观看到差异。

### 3. 关键代码

`cli-colors.ts` 集中放 CLI 色值：

```ts
export const CLI_COLORS = {
  brand: 'magenta',
  status: 'gray',
  // ...
}
```

`theme.ts` 核心扩展（Spinner 部分与用户示例一致）：

```ts
export const cliInkUiTheme = extendTheme(defaultTheme, {
  components: {
    Spinner: {
      styles: {
        frame: () => ({ color: CLI_COLORS.brand }),
        label: () => ({ color: CLI_COLORS.status }),
      },
    },
  },
})
```

使用方式：

```tsx
<ThemeProvider theme={cliInkUiTheme}>
  <Spinner label="Loading" />
</ThemeProvider>
```

自定义组件也可注册进 theme，在组件内用 `useComponentTheme('YourComponent')` 读取。
