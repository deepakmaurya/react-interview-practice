import { useCallback, useState } from "react";
import SearchBar from "../components/SearchBar";


export default function UseCallback() {
    const [count, setCount] = useState(0);
    const [query, setQuery] = useState("");

    const handleSearch = useCallback((searchText) => {
        console.log("Searching for:", searchText);
        setQuery(searchText);
    }, []);

    return (
        <>
            <h1>UseCallback</h1>
            <p>Count: {count}</p>
            <p>Search query: {query || "No search yet"}</p>

            <button onClick={() => setCount((prev) => prev + 1)}>
                Increase Count
            </button>

            <SearchBar onSearch={handleSearch} />
        </>
    );
}
