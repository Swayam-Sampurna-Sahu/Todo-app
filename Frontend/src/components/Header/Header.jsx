import React from "react";
import './Header.css'

const Header=()=>{
    return(
        <div className="header">
            <div className="header-right">
                <h2>Welcome to Dashboard 👋 !</h2>
                <p>every task you complete is a step to close to your goals.</p>
            </div>
            
                <button>Add Task +</button>
        </div>
    )
}
export default Header