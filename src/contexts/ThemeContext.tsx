import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Theme {
  id: string;
  name: string;
  cssFile: string;
  description?: string;
}

interface ThemeContextType {
  currentTheme: Theme;
  setTheme: (themeId: string) => void;
  availableThemes: Theme[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
  themes: Theme[];
  defaultTheme?: string;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  themes,
  defaultTheme = 'default-purple'
}) => {
  // Load theme from localStorage or use default
  const getInitialTheme = (): Theme => {
    const savedThemeId = localStorage.getItem('boss-theme');
    const theme = themes.find(t => t.id === savedThemeId);
    return theme || themes.find(t => t.id === defaultTheme) || themes[0];
  };

  const [currentTheme, setCurrentTheme] = useState<Theme>(getInitialTheme);

  // Load theme CSS
  useEffect(() => {
    // Remove any existing theme stylesheets
    const existingThemeLinks = document.querySelectorAll('link[data-theme-stylesheet]');
    existingThemeLinks.forEach(link => link.remove());

    // Add new theme stylesheet
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `/themes/${currentTheme.cssFile}`;
    link.setAttribute('data-theme-stylesheet', 'true');
    document.head.appendChild(link);

    // Save to localStorage
    localStorage.setItem('boss-theme', currentTheme.id);

    // Set data attribute on html element for easy CSS targeting
    document.documentElement.setAttribute('data-theme', currentTheme.id);
  }, [currentTheme]);

  const setTheme = (themeId: string) => {
    const theme = themes.find(t => t.id === themeId);
    if (theme) {
      setCurrentTheme(theme);
    }
  };

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme, availableThemes: themes }}>
      {children}
    </ThemeContext.Provider>
  );
};
