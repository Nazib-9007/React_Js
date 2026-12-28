import { useRef, useState } from "react"

export default function UseRef() {
    // const [count, setCount] = useState(0)
    // //useRef()= stop the re-render
    // let valu = useRef(0)
    // let color = useRef()

    // const handel = () => {
    //     valu.current = valu.current + 1
    //     console.log('Again re render!')
    //     console.log(`Now value is ${valu.current}`)
    //     setCount(count + 1);
    // }

    // const change = () =>{
    //     color.current.style.backgroundColor = "yellow"
    // }

    const [timer, setTimer] = useState(0)
    const [minute, setMinute] = useState(0)
    const [hour, sethour] = useState(0)
    let time = useRef(null)

    const startTimer = () => {
        time.current = setInterval(() => {
            setTimer(timer => {
                const newTime = timer + 1
                setMinute(Math.floor(newTime / 60))
                sethour(Math.floor(newTime / 3600))
                return newTime
            })
        })
    }

    const stopTimer = () => {
        clearInterval(time.current)
        time.current = null
    }

    const restTimer = () => {
        stopTimer()
        setTimer(0)
    }

    return (
        <>
            {/* <button ref={color} onClick={handel}>Increment</button> <br />
            <button onClick={change}>Change Color</button>
            <h2>Count: {count}</h2> */}
            <h1>Time:{hour} hour: {minute} minute : {timer} seconds</h1>
            <button onClick={startTimer}>Start</button><br />
            <button onClick={stopTimer}>Stop</button><br />
            <button onClick={restTimer}>Reset</button>
        </>
    )
}