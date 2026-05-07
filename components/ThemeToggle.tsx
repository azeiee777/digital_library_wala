'use client'

import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from './ThemeProvider'

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return (
      <div
        className="h-9 w-[82px] rounded-xl bg-slate-100 dark:bg-white/5 animate-pulse"
        aria-hidden="true"
      />
    )
  }

  const isDark = theme === 'dark'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="flex items-center gap-0.5 p-1 rounded-xl border transition-all duration-200
        bg-slate-100 border-slate-200 hover:border-violet-400
        dark:bg-white/5 dark:border-white/10 dark:hover:border-violet-500"
    >
      <span
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
          !isDark
            ? 'bg-white text-amber-600 shadow-sm'
            : 'text-slate-400 dark:text-slate-500'
        }`}
      >
        <Sun className="w-3.5 h-3.5 flex-shrink-0" />
        <span className="hidden sm:block">Light</span>
      </span>

      <span
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
          isDark
            ? 'bg-slate-700 text-violet-300 shadow-sm'
            : 'text-slate-400'
        }`}
      >
        <Moon className="w-3.5 h-3.5 flex-shrink-0" />
        <span className="hidden sm:block">Dark</span>
      </span>
    </button>
  )
}
