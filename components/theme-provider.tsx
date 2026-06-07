"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
  type ReactNode,
} from "react"

type Theme = "dark" | "light" | "system"

interface ThemeProviderProps {
  children: ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

interface ThemeProviderState {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeProviderContext = createContext<ThemeProviderState | undefined>(
  undefined
)

export function ThemeProvider({
  children,
  defaultTheme = "dark",
  storageKey = "hostcloudbr-theme",
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (defaultTheme === "light") return "light"
    return "dark"
  })

  useEffect(() => {
    if (typeof document === "undefined") return

    const root = document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add("dark")
    if (theme !== "dark") setThemeState("dark")
  }, [theme])

  const setTheme = (newTheme: Theme) => {
    if (newTheme !== "dark") return
    setThemeState("dark")
    if (typeof window !== "undefined") localStorage.setItem(storageKey, "dark")
  }

  const value = useMemo(() => ({ theme, setTheme }), [theme])

  return (
    <ThemeProviderContext.Provider value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export function useTheme(): ThemeProviderState {
  const context = useContext(ThemeProviderContext)
  if (!context)
    throw new Error("useTheme deve ser usado dentro de um ThemeProvider")
  return context
}
