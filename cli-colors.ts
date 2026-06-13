import type { TextProps } from 'ink'

// CLI 品牌色板：集中定义，供 extendTheme 复用
export const CLI_COLORS = {
  brand: 'magenta',
  status: 'gray',
  success: 'green',
  error: 'red',
  warning: 'yellow',
  info: 'cyan',
} as const satisfies Record<string, NonNullable<TextProps['color']>>
