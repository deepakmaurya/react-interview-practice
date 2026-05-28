import { useMemo, useState } from "react";

export default function UseMemo() {
    const [btnState, setBtnState] = useState(false);
    const result = useMemo(() => {
        console.log('Calculating result...');
        return btnState ? 'Button is ON' : 'Button is OFF';
    }, [btnState]);
    return (
        <>
            <h1>useMemo Hook</h1>
            <p>{result}</p>
            <button onClick={() => setBtnState(!btnState)}>
                Toggle Button
            </button>
        </>
    );
}
