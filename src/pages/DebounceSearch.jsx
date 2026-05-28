import { useEffect, useMemo, useState } from "react";

const QUESTIONS = [
    "React useState",
    "React useEffect",
    "React useMemo",
    "React useCallback",
    "React useRef",
    "React useContext",
    "React Router",
    "Controlled components",
    "Debounce search",
    "Infinite scroll",
    "Form validation",
    "Component composition",
];

export default function DebounceSearch() {
    const [searchText, setSearchText] = useState("");
    const [debouncedSearchText, setDebouncedSearchText] = useState("");

    useEffect(() => {
        const timerId = setTimeout(() => {
            setDebouncedSearchText(searchText);
        }, 500);

        return () => clearTimeout(timerId);
    }, [searchText]);

    const filteredQuestions = useMemo(() => {
        const query = debouncedSearchText.trim().toLowerCase();

        if (!query) {
            return QUESTIONS;
        }

        return QUESTIONS.filter((question) =>
            question.toLowerCase().includes(query)
        );
    }, [debouncedSearchText]);

    return (
        <main className="debounce-search-page">
            <h1>Debounce Search</h1>

            <input
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search topics"
            />

            <p>Typing value: {searchText || "Empty"}</p>
            <p>Debounced value: {debouncedSearchText || "Empty"}</p>

            <div className="search-results">
                {filteredQuestions.map((question) => (
                    <article className="search-result-item" key={question}>
                        {question}
                    </article>
                ))}
            </div>
        </main>
    );
}
