import { useTheme } from "../context/useTheme";

export function ThemeToggle() {
    const {theme, toggleTheme} = useTheme();

    return (<>
        <button onClick={() => toggleTheme()}>Toggle Theme {theme}</button>
        </>
    )
}
