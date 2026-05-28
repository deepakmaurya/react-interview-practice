import { useState } from "react";
import { ThemeContext } from "./ThemeStore";

export function ThemeProvider({children, defaultTheme="dark"}) {
    const [theme, setTheme] = useState(defaultTheme);
    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? "dark" : "light");
    }
    const value = {
        theme, setTheme, toggleTheme
    }

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )
}
