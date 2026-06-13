import React, { FC, useEffect, useState } from 'react'
import { Box, Newline, Text, render } from 'ink'
import {
  ProgressBar,
  Spinner,
  StatusMessage,
  ThemeProvider,
  UnorderedList,
  defaultTheme,
} from '@inkjs/ui'
import { cliInkUiTheme } from './theme.js'

// 单列标题
const ColumnTitle: FC<{ title: string; hint: string }> = ({ title, hint }) => (
  <Box flexDirection="column" marginBottom={1}>
    <Text bold color="cyan">
      {title}
    </Text>
    <Text color="gray">{hint}</Text>
  </Box>
)

// 同一组组件，便于左右对比 defaultTheme 与 cliInkUiTheme
const ThemePreview: FC = () => {
  const [progress, setProgress] = useState(35)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((value) => (value >= 100 ? 0 : value + 5))
    }, 500)

    return () => {
      clearInterval(timer)
    }
  }, [])

  return (
    <Box flexDirection="column">
      <Spinner label="正在同步配置…" />
      <Newline />
      <ProgressBar value={progress} />
      <Text color="gray">progress: {progress}</Text>
      <Newline />
      <StatusMessage variant="success">任务已完成</StatusMessage>
      <StatusMessage variant="warning">磁盘空间不足</StatusMessage>
      <StatusMessage variant="error">连接已断开</StatusMessage>
      <StatusMessage variant="info">按 ctrl+c 可退出</StatusMessage>
      <Newline />
      <UnorderedList>
        <UnorderedList.Item>
          <Text>extendTheme 合并 defaultTheme</Text>
        </UnorderedList.Item>
        <UnorderedList.Item>
          <Text>ThemeProvider 注入子树</Text>
        </UnorderedList.Item>
        <UnorderedList.Item>
          <Text>styles / config 均可覆盖</Text>
        </UnorderedList.Item>
      </UnorderedList>
    </Box>
  )
}

const App: FC = () => (
  <Box flexDirection="column" padding={1}>
    <Text bold color="magenta">
      @inkjs/ui extendTheme 主题定制
    </Text>
    <Text color="gray">左：defaultTheme · 右：cliInkUiTheme（见 theme.ts）</Text>
    <Newline />
    <Box gap={4}>
      <Box flexDirection="column" width={36}>
        <ColumnTitle title="defaultTheme" hint="@inkjs/ui 内置默认样式" />
        <ThemeProvider theme={defaultTheme}>
          <ThemePreview />
        </ThemeProvider>
      </Box>
      <Box flexDirection="column" width={36}>
        <ColumnTitle title="cliInkUiTheme" hint="extendTheme + CLI_COLORS" />
        <ThemeProvider theme={cliInkUiTheme}>
          <ThemePreview />
        </ThemeProvider>
      </Box>
    </Box>
    <Newline />
    <Text color="gray">ctrl+c 退出</Text>
  </Box>
)

render(<App />)
