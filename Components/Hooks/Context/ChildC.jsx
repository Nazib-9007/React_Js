import { useContext } from "react"
import { ThemeContext } from "../../../App"

function ChildC() {
    const { theme, setTheme } = useContext(ThemeContext)

    const change = () => {
        setTheme(theme === "light" ? "dark" : "light")
    }

    return (
        <div>
            <button onClick={change}>Change Theme</button>
        </div>
    )
}

export default ChildC