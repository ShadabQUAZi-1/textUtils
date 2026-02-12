// import logo from './logo.svg';
import "./App.css";
import Navbar from "./component/Navbar";
import Formtext from "./component/Formtext";
import Theme from "./component/ThemeAcc";
import React, { useState } from "react";
import Alert from "./component/Alert";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// import PropTypes from 'prop-types';
// let name = "Shadab"
function App() {
  
  const [mode, setMode] = useState("light")
  const [modemsg, setmodemsg] = useState(" Enable Dark Mode")
  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      setmodemsg("Enable Light Mode");
      document.body.style.backgroundColor = '#042743';

    } else {
      setMode("light");
      setmodemsg("Enable Dark Mode");
      document.body.style.backgroundColor = 'white';

    }
  }
  const [alert, setAlert] = useState(null);
  const showalert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };
  return (
    // JSX fragment
    <>
      <BrowserRouter>
        <Navbar
          //  title= {300}    //set by dafault
          About="About us"
          mode={mode}
          toggleMode={toggleMode}
          modemsg= {modemsg}
          />

        <Alert alert={alert} />
        <Routes>
          <Route exact path="/" element={
              <Formtext showalert={showalert} 
          mode={mode}

              heading="Enter your text" />
            }
          ></Route>
          <Route exact path="/about" element={<Theme />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
const data = {name:"shadab", age : 25, }
console.log(Object.values(data));

console.log("hi");

export default App;
