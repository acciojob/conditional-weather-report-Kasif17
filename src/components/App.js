
import React, { useState } from "react";
import './../styles/App.css';
import Display from "./Display";
const App = () => {
  const [weater] = useState({tempreture: 20, conditions: "sunny" })
  return (
    <div>
        <Display temperature={weater.tempreture} conditions={weater.conditions}/>
    </div>
  )
}

export default App
