import React from "react";
import Navbar from "./components/Navbar/Navbar";
import {Routes,Route} from "react-router-dom"
import Home from "./pages/Home/Home";
import { useState } from "react";
import LoginPopup from "./components/LoginPop/LoginPop";
import TaskPop from "./components/TaskPop/TaskPop";
import { ToastContainer } from "react-toastify";

const App=()=>{
  
  const [showLogin,setShowLogin]=useState(false)
  return(
    <>
    {showLogin ? <LoginPopup setShowLogin={setShowLogin}/>:<></>}
    <div className="app">
      <Navbar setShowLogin={setShowLogin}/>
      <hr />
      <TaskPop />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <ToastContainer />
    </div>
    </>
  )
}
export default App