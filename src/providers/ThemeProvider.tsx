'use client';

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from 'react';
import { DEFAULT_THEME, THEME_STORAGE_KEY, THEMES, type Theme } from '@/lib/theme';

type ThemeName = Theme | 'system';
type ThemeUpdater = ThemeName | ((previousTheme: ThemeName) => ThemeName);

interface ThemeContextValue {
    theme: ThemeName;
    setTheme: (theme: ThemeUpdater) => void;
    resolvedTheme: Theme;
    themes: readonly Theme[];
    systemTheme: undefined;
    forcedTheme: undefined;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const FALLBACK_THEME_CONTEXT: ThemeContextValue = {
    theme: DEFAULT_THEME,
    setTheme: () => {},
    resolvedTheme: DEFAULT_THEME,
    themes: THEMES,
    systemTheme: undefined,
    forcedTheme: undefined,
};

const TRANSITION_DISABLE_STYLE =
    '*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}';

function applyThemeToDocument(theme: ThemeName) {
    const resolved = theme === 'light' || theme === 'dark' ? theme : DEFAULT_THEME;
    const root = document.documentElement;
    root.classList.remove(...THEMES);
    root.classList.add(resolved);
    root.style.colorScheme = resolved;
}

function disableTransitionsTemporarily() {
    const style = document.createElement('style');
    style.appendChild(document.createTextNode(TRANSITION_DISABLE_STYLE));
    document.head.appendChild(style);
    // Force style recalculation before removing the override on the next frame.
    window.getComputedStyle(document.body);
    window.setTimeout(() => {
        style.remove();
    }, 1);
}

interface ThemeProviderProps {
    children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
    const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);

    // The server-rendered theme script already applied the stored class to
    // <html>; mirror it into React state after hydration to avoid both a
    // hydration mismatch and an unnecessary DOM class flip.
    useEffect(() => {
        const classes = document.documentElement.classList;
        if (classes.contains('light')) {
            setThemeState('light');
        } else if (classes.contains('dark')) {
            setThemeState('dark');
        } else {
            applyThemeToDocument(DEFAULT_THEME);
        }

        const onStorage = (event: StorageEvent) => {
            if (event.key !== THEME_STORAGE_KEY) return;
            if (event.newValue === 'light' || event.newValue === 'dark') {
                setThemeState(event.newValue);
                applyThemeToDocument(event.newValue);
            }
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    const setTheme = useCallback((updater: ThemeUpdater) => {
        const nextTheme = typeof updater === 'function' ? updater(theme) : updater;
        const resolved = nextTheme === 'light' || nextTheme === 'dark' ? nextTheme : DEFAULT_THEME;

        disableTransitionsTemporarily();
        setThemeState(resolved);
        applyThemeToDocument(resolved);

        try {
            localStorage.setItem(THEME_STORAGE_KEY, resolved);
        } catch {
            // Ignore storage write failures.
        }
    }, [theme]);

    const value = useMemo<ThemeContextValue>(
        () => ({
            theme,
            setTheme,
            resolvedTheme: theme,
            themes: THEMES,
            systemTheme: undefined,
            forcedTheme: undefined,
        }),
        [theme, setTheme],
    );

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
    return useContext(ThemeContext) ?? FALLBACK_THEME_CONTEXT;
}
