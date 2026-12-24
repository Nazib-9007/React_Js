import { useEffect, useState } from "react"

export default function UseEffect() {
    const [count, setCount] = useState(0)
    const [message, setMessage] = useState("")

    useEffect(()=>{
        console.log("UseEffect render!")
    }, [])

    const handleIncrement = () => {
        if (count >= 10) {
            setMessage("No need for extra moves!")
            return
        }
        setMessage("")
        setCount(count => count + 1)
    }

    const handleDecrement = () => {
        if (count <= 0) {
            setMessage("Nothing else...")
            return
        }
        setMessage("")
        setCount(count => count - 1)
    }
    return (
        <>
            {console.log("Main Component rendering!")}
            <h2>{count}</h2>
            <button onClick={handleIncrement}>Increment</button>
            <button onClick={handleDecrement}>Decrement</button>
            <h2 className="txt">{message}</h2>
        </>
    )
}