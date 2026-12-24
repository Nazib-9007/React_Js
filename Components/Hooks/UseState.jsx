import { useState } from "react"

export default function UseState() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState("")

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
    <div>
      <h2>{count}</h2>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      <h2 className="txt">{message}</h2>
    </div>
  )
}