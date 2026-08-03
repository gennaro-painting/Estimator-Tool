import React, { createContext, useContext, useState, useEffect } from 'react';
import { ColorTheme, ThemeConfig, THEMES } from '../types/theme';

interface ThemeContextType {
  theme: ColorTheme;
  setTheme: (theme: ColorTheme) => void;
  config: ThemeConfig;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'tyso_estimator_active_theme_v2';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ColorTheme>('amber-gold');

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ColorTheme;
      if (savedTheme && THEMES[savedTheme]) {
        setThemeState(savedTheme);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const setTheme = (newTheme: ColorTheme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    } catch (e) {
      console.error(e);
    }
  };

  const config = THEMES[theme] || THEMES['amber-gold'];

  useEffect(() => {
    // Inject dynamic CSS root variables for accent colors
    const root = document.documentElement;
    root.style.setProperty('--theme-primary', config.primaryHex);
  }, [config]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, config }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
