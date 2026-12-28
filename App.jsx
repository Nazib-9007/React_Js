// import { useState } from "react";
import "./App.css";
// import UseState from "./Components/Hooks/UseState.jsx"
// import UseEffect from "./Components/Hooks/UseEffect.jsx";
// import List from "./Components/List";
// import Props from './Components/Props.jsx'
// import UseEffData from './Components/Hooks/UseEffData.jsx'
import UseMemo from "./Components/Hooks/UseMemo.jsx";
// import UseRef from "./Components/Hooks/UseRef.jsx";

function App() {
  // const [state, setState] = useState(true)
  return (
    <>
      {/* <Props name="React Js" age={25} course="React Js"/> */}
      {/* <List /> */}
      {/* <UseState /> */}
      {/* <button onClick={() => setState(!state)}>Toggle</button>
      {state ? <UseEffect /> : ""} */}
      {/* <UseEffData /> */}
      {/* <UseRef /> */}
      <UseMemo />
    </>
  );
}

export default App;
