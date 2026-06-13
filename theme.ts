import type { TextProps } from 'ink'
import { defaultTheme, extendTheme } from '@inkjs/ui'
import { CLI_COLORS } from './cli-colors.js'

type StatusMessageVariant = 'info' | 'success' | 'error' | 'warning'

const statusIconByVariant: Record<StatusMessageVariant, string> = {
  success: '✔',
  error: '✖',
  warning: '⚠',
  info: '●',
}

// 基于 defaultTheme 扩展：每个组件都覆盖可见的 styles / config
export const cliInkUiTheme = extendTheme(defaultTheme, {
  components: {
    Spinner: {
      styles: {
        frame: (): Pick<TextProps, 'color'> => ({ color: CLI_COLORS.brand }),
        label: (): Pick<TextProps, 'color'> => ({ color: CLI_COLORS.status }),
      },
    },
    ProgressBar: {
      styles: {
        completed: (): Pick<TextProps, 'color'> => ({ color: CLI_COLORS.info }),
        remaining: (): Pick<TextProps, 'color'> => ({ color: CLI_COLORS.status }),
      },
      config: () => ({
        completedCharacter: '█',
        remainingCharacter: '░',
      }),
    },
    UnorderedList: {
      styles: {
        marker: (): Pick<TextProps, 'color' | 'bold'> => ({
          color: CLI_COLORS.brand,
          bold: true,
        }),
      },
      config: () => ({
        marker: '▸',
      }),
    },
    StatusMessage: {
      styles: {
        icon: ({ variant }: { variant: StatusMessageVariant }): Pick<
          TextProps,
          'color'
        > => ({
          color: CLI_COLORS[variant],
        }),
        message: (): Pick<TextProps, 'bold' | 'color'> => ({
          bold: true,
          color: CLI_COLORS.status,
        }),
      },
      config: ({ variant }: { variant: StatusMessageVariant }) => ({
        icon: statusIconByVariant[variant],
      }),
    },
  },
})
