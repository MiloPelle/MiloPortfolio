import React, { useState } from "react";
import "./App.css";
import Main from "./containers/Main";
import { ThemeProvider } from "styled-components";
import { lightTheme, darkTheme } from "./theme";
import { GlobalStyles } from "./global";
import { ThemeModeContext, getInitialIsDark, saveIsDark } from "./themeMode";

function App() {
  const [isDark, setIsDark] = useState(getInitialIsDark);
  const theme = isDark ? darkTheme : lightTheme;

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    saveIsDark(next);
  };

  return (
    <ThemeModeContext.Provider value={{ isDark, toggleTheme }}>
      <ThemeProvider theme={theme}>
        <>
          <GlobalStyles />
          <div>
            <Main theme={theme} />
          </div>
        </>
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}

export default App;
