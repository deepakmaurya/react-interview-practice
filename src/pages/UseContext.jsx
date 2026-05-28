import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

export default function UseContext() {
    const [theme, setTheme] = useState("light");

    return (
        <ThemeContext.Provider value={theme}>
            <div>
                <h1>UseContext</h1>
                <button onClick={() => setTheme((prev) => prev === "light" ? "dark" : "light")}>
                    Toggle Theme
                </button>
                <Profile />
            </div>
        </ThemeContext.Provider>
    );
}

function Profile() {
    return (
        <section>
            <h2>Profile</h2>
            <ThemeStatus />
        </section>
    );
}

function ThemeStatus() {
    const theme = useContext(ThemeContext);

    return (
        <p>Child ThemeStatus component: Current theme: {theme}</p>
    );
}
