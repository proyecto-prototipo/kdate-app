import React, { createContext, useContext, useState, useMemo } from "react";

const themeColors = {
  light: {
    background: "#F8F4FF",
    card: "#FFFFFF",
    text: "#17123B",
    subtext: "#6F6D91",
    primary: "#C25CE7",
    border: "rgba(230,230,240,0.9)",
  },
  dark: {
    background: "#121212",
    card: "#1C1C1E",
    text: "#FFFFFF",
    subtext: "#AAA",
    primary: "#C25CE7",
    border: "#333",
  },
};

const ThemeContext = createContext<any>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [darkMode, setDarkMode] = useState(false);

  // useMemo evita que los colores se recalculen innecesariamente
  const theme = useMemo(() => (darkMode ? themeColors.dark : themeColors.light), [darkMode]);

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);