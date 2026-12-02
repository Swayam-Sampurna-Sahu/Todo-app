import React, { useState } from "react";
import './Count.css'

const Count = () => {
    const [count, setCount] = useState(0)
    const [number, setNumber] = useState(0)
    const [date, setDate] = useState("");


    return (
        <div className="count">
            <div className="count-box">
                <div className="box">
                    <h5>Total Task</h5>
                    <h2>{count}</h2>
                </div>
                <div className="box">
                    <h5>Completed Task</h5>
                    <h2>{number}</h2>
                </div>
            </div>
            <div className="calendar">
                <h2>My Calendar</h2>

                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />

                <p>Selected Date: {date}</p>
            </div>
        </div>
    )
}
export default Count