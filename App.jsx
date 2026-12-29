// // import { useState } from "react";
// import { createContext, useState } from "react";
// import "./App.css";
// import UseContext from "./Components/Hooks/Context/UseContext";
// // import UseState from "./Components/Hooks/UseState.jsx"
// // import UseEffect from "./Components/Hooks/UseEffect.jsx";
// // import List from "./Components/List";
// // import Props from './Components/Props.jsx'
// // import UseEffData from './Components/Hooks/UseEffData.jsx'
// // import UseMemo from "./Components/Hooks/UseMemo.jsx";
// // import UseRef from "./Components/Hooks/UseRef.jsx";


// const ThemeContext = createContext();


// function App() {
//   // const [state, setState] = useState(true)

//   const [theme, setTheme] = useState("beige")
//   return (
//     <>
//       {/* <Props name="React Js" age={25} course="React Js"/> */}
//       {/* <List /> */}
//       {/* <UseState /> */}
//       {/* <button onClick={() => setState(!state)}>Toggle</button>
//       {state ? <UseEffect /> : ""} */}
//       {/* <UseEffData /> */}
//       {/* <UseRef /> */}
//       {/* <UseMemo /> */}

//       <ThemeContext.Provider value={{ theme, setTheme }}>
//         <div className="container" style={{ backgroundColor: theme === 'beige' ? "dark" : "beige" }}>
//           <UseContext />
//         </div>

//       </ThemeContext.Provider>
//     </>
//   );
// }

// export default App;
// export { ThemeContext };

import "./App.css"
import UseContext from "./Components/Hooks/Context/UseContext"

import { createContext, useState } from "react"

export const ThemeContext = createContext()
function App() {
    const [theme, setTheme] = useState("light")

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            <div
                className="container"
                style={{
                    backgroundColor: theme === "light" ? "beige" : "#222",
                    color: theme === "light" ? "#222" : "white",
                }}
            >
                <UseContext />
            </div>
        </ThemeContext.Provider>
    )
}

export default App