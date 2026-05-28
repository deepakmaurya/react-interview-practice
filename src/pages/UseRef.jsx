import { useRef, useState } from "react";

export default function UseRef() {
    const inputRef = useRef(null);
    const timeoutRef = useRef(null);
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    const focusInput = () => {
        inputRef.current.focus();
    };

    const clearInput = () => {
        setName("");
        inputRef.current.focus();
    };

    const showDelayedMessage = () => {
        timeoutRef.current = setTimeout(() => {
            setMessage(`Saved name: ${name || "Empty"}`);
        }, 1000);
    };

    const cancelMessage = () => {
        clearTimeout(timeoutRef.current);
        setMessage("Message cancelled");
    };

    return (
        <>
            <h1>useRef Hook</h1>

            <input
                ref={inputRef}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Type your name"
            />

            <button onClick={focusInput}>Focus Input</button>
            <button onClick={clearInput}>Clear Input</button>
            <button onClick={showDelayedMessage}>Show Message Later</button>
            <button onClick={cancelMessage}>Cancel Message</button>

            <p>Name: {name || "Empty"}</p>
            <p>{message}</p>
        </>
    );
}
