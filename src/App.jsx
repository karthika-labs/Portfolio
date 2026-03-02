import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Prtfolio from "./Prtfolio";
import Card from "./Card";

function App() {
  return (
    <>
      <div className="min-h-screen bg-black ">
        <Prtfolio></Prtfolio>
      </div>
    </>
  );
}

export default App;
