import React, { useState } from "react";
import './Count.css'

const Count = () => {
    const [count, setCount] = useState(0)
    const [number, setNumber] = useState(0)
    const [currentDate, setCurrentDate] = useState(new Date());


    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();

    const totalDays = new Date(year, month + 1, 0).getDate();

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

                <div className="calendar-header">
                    <button>{"<"}</button>
                    <h2>
                        {currentDate.toLocaleString("default", {
                            month: "long"
                        })}
                        {" "}
                        {currentDate.getFullYear()}
                    </h2>

                    <button>{">"}</button>
                </div>
                <div className="calendar-weekdays">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                        <div key={day}>{day}</div>
                    ))}
                </div>

                <div className="calendar-days">

                    {Array.from({ length: firstDay }).map((_, index) => (
                        <div key={"empty-" + index}></div>
                    ))}

                    {Array.from({ length: totalDays }).map((_, index) => (
                        <div key={index}>
                            {index + 1}
                        </div>
                    ))}

                </div>

            </div>
        </div>
    )
}
export default Count