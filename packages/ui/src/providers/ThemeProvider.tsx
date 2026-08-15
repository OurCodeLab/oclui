import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ColorMode, ThemeContextValue, ThemeName } from '../lib/theme'

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

export interface ThemeProviderProps {
  children: React.ReactNode
  /**
   * The default theme to use
   * @default 'default'
   */
  defaultTheme?: ThemeName
  /**
   * The default color mode
   * @default 'system'
   */
  defaultColorMode?: ColorMode
  /**
   * Whether to persist theme preferences to localStorage
   * @default true
   */
  enableStorage?: boolean
  /**
   * Custom storage key prefix
   * @default 'oclui'
   */
  storageKeyPrefix?: string
}

/**
 * ThemeProvider manages theme and color mode state for OCLUI components.
 * 
 * @example
 * ```tsx
 * import { ThemeProvider } from '@oclui/react'
 * 
 * function App() {
 *   return (
 *     <ThemeProvider defaultTheme="corporate" defaultColorMode="dark">
 *       <YourApp />
 *     </ThemeProvider>
 *   )
 * }
 * ```
 */
export function ThemeProvider({
  children,
  defaultTheme = 'default',
  defaultColorMode = 'system',
  enableStorage = true,
  storageKeyPrefix = 'oclui',
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeName>(() => {
    if (typeof window === 'undefined') return defaultTheme
    if (!enableStorage) return defaultTheme
    
    const stored = localStorage.getItem(`${storageKeyPrefix}-theme`)
    return (stored as ThemeName) || defaultTheme
  })

  const [colorMode, setColorModeState] = useState<ColorMode>(() => {
    if (typeof window === 'undefined') return defaultColorMode
    if (!enableStorage) return defaultColorMode
    
    const stored = localStorage.getItem(`${storageKeyPrefix}-color-mode`)
    return (stored as ColorMode) || defaultColorMode
  })

  const [resolvedColorMode, setResolvedColorMode] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    if (colorMode === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return colorMode
  })

  // Listen for system color scheme changes
  useEffect(() => {
    if (colorMode !== 'system') {
      setResolvedColorMode(colorMode)
      return
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    
    const handleChange = (e: MediaQueryListEvent) => {
      setResolvedColorMode(e.matches ? 'dark' : 'light')
    }

    setResolvedColorMode(mediaQuery.matches ? 'dark' : 'light')
    mediaQuery.addEventListener('change', handleChange)

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [colorMode])

  // Apply theme and color mode to document
  useEffect(() => {
    const root = document.documentElement

    // Remove all theme classes
    root.classList.remove(
      'theme-default', 
      'theme-corporate', 
      'theme-minimal',
      'theme-classic',
      'theme-executive',
      'theme-minimalist',
      'theme-serenity',
      'theme-vibrance',
      'theme-omnireserve'
    )
    
    // Add current theme class
    root.classList.add(`theme-${theme}`)

    // Set theme data attribute
    root.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const root = document.documentElement

    // Remove light/dark classes
    root.classList.remove('light', 'dark')
    
    // Add current color mode class
    root.classList.add(resolvedColorMode)

    // Set color mode data attribute
    root.setAttribute('data-color-mode', resolvedColorMode)
  }, [resolvedColorMode])

  const setTheme = useCallback((newTheme: ThemeName) => {
    setThemeState(newTheme)
    if (enableStorage && typeof window !== 'undefined') {
      localStorage.setItem(`${storageKeyPrefix}-theme`, newTheme)
    }
  }, [enableStorage, storageKeyPrefix])

  const setColorMode = useCallback((newColorMode: ColorMode) => {
    setColorModeState(newColorMode)
    if (enableStorage && typeof window !== 'undefined') {
      localStorage.setItem(`${storageKeyPrefix}-color-mode`, newColorMode)
    }
  }, [enableStorage, storageKeyPrefix])

  const value = useMemo<ThemeContextValue>(() => ({
    theme,
    setTheme,
    colorMode,
    setColorMode,
    resolvedColorMode,
  }), [theme, setTheme, colorMode, setColorMode, resolvedColorMode])

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

/**
 * Hook to access theme context.
 * 
 * @example
 * ```tsx
 * function ThemeToggle() {
 *   const { colorMode, setColorMode } = useTheme()
 *   
 *   return (
 *     <button onClick={() => setColorMode(colorMode === 'dark' ? 'light' : 'dark')}>
 *       Toggle theme
 *     </button>
 *   )
 * }
 * ```
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  
  return context
}

/**
 * Hook to check if dark mode is currently active.
 */
export function useIsDarkMode(): boolean {
  const { resolvedColorMode } = useTheme()
  return resolvedColorMode === 'dark'
}
