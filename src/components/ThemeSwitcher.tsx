import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import './ThemeSwitcher.css';

const ThemeSwitcher: React.FC = () => {
  const { currentTheme, setTheme, availableThemes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleThemeChange = (themeId: string) => {
    setTheme(themeId);
    setIsOpen(false);
  };

  // Get emoji for each theme
  const getThemeIcon = (themeId: string): string => {
    const icons: { [key: string]: string } = {
      'corporate-blue': '💼',
      'sky-blue': '☁️',
      'professional-gray': '⚖️',
      'slate': '🏢',
      'success-green': '📈',
      'teal': '🏥',
      'royal-purple': '👑',
      'amber': '🌟',
      'navy': '🎖️',
      'charcoal': '🖤'
    };
    return icons[themeId] || '🎨';
  };

  return (
    <div className="theme-switcher" ref={dropdownRef}>
      <button
        className="theme-switcher-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Switch theme"
        title="Change theme"
      >
        <span className="theme-icon">{getThemeIcon(currentTheme.id)}</span>
        <span className="theme-name">{currentTheme.name}</span>
        <svg
          className={`dropdown-arrow ${isOpen ? 'open' : ''}`}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 6L8 10L12 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="theme-dropdown">
          <div className="theme-dropdown-header">
            Choose Theme
          </div>
          <div className="theme-list">
            {availableThemes.map((theme) => (
              <button
                key={theme.id}
                className={`theme-option ${currentTheme.id === theme.id ? 'active' : ''}`}
                onClick={() => handleThemeChange(theme.id)}
              >
                <span className="theme-option-icon">{getThemeIcon(theme.id)}</span>
                <div className="theme-option-content">
                  <span className="theme-option-name">{theme.name}</span>
                  {theme.description && (
                    <span className="theme-option-description">{theme.description}</span>
                  )}
                </div>
                {currentTheme.id === theme.id && (
                  <svg
                    className="check-icon"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M16.6666 5L7.49998 14.1667L3.33331 10"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeSwitcher;
