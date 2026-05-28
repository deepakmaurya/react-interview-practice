import { useState } from "react";


function Counter() {
    const [count, setCount] = useState(0);
    const handleClick = () => {
        setCount(count => count + 1);
    };
    return (
        <div>
            <h1>Counter</h1>
            <button onClick={handleClick}>Click Me {count}</button>
        </div>
    )
}

export default Counter;
