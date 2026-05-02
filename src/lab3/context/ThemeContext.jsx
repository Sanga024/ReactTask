import React, { createContext, useContext, useState } from 'react';

export const ThemeContext = createContext();

/**
 * ThemeProvider — wraps the entire app and provides theme state.
 * Consumers read `theme` ('light'|'dark') and call `toggleTheme`.
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () =>
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
