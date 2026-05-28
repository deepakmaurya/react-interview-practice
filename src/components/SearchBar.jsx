
import { memo } from "react";

function SearchBar({ onSearch }) {
    console.log("SearchBar rendered");

    return (
        <div>
            <button onClick={() => onSearch("react")}>
                Search React
            </button>
        </div>
    );
}

export default memo(SearchBar);
