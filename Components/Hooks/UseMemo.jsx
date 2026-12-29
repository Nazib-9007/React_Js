import { useMemo, useState } from "react"

export default function UseMemo() {
    const [count, setCount] = useState(0)
    const [input, setInput] = useState(0)

    function expensiveUse(num) {
        console.log("This is expensive function")
        // for (let i = 0; i < 1000000; i++) {}
        return num * 2
    }

    const doubleValue = useMemo(() => expensiveUse(Number(input)), [input])

    return (
        <div className="main">
            <button onClick={() => setCount(c => c + 1)}>Increment</button>
            <h2>{count}</h2>
            <h1>{doubleValue}</h1>
            <input
                type="number"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
        </div>
    )
}