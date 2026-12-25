'use client'

import { useTheme } from '@/components/common/ThemeProvider'
import { Button } from '@/components/common/Button'
import AnimatedToggle from './AnimatedToggle'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <Button
      onClick={toggleTheme}
      variant="ghost"
      size="icon"
      aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
      title={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
      className="text-ink-secondary hover:text-ink-primary"
    >
      <AnimatedToggle isDark={theme === 'dark'} />
    </Button>
  )
}