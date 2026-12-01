
import React, { useContext, useState } from "react";
import './Navbar.css';
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";

const Navbar = ({ setShowLogin }) => {

    const [menu, setMenu] = useState("home");

    const { token, setToken } = useContext(StoreContext);

    // Logout function
    const logout = () => {
        setToken("");
        localStorage.removeItem("token");
    };

    return (
        <div className="navbar">

            <div className="navbar-profile">
                <img src={assets.logo} alt="TaskFix Logo" className="logo" />
                <b>TaskFix</b>
            </div>

            <div className="navbar-menu">
                <ul>
                    <li>
                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                setMenu("home");
                            }}
                            className={menu === "home" ? "active" : ""}
                        >
                            Dashboard
                        </a>
                    </li>

                    <li>
                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                setMenu("task");
                            }}
                            className={menu === "task" ? "active" : ""}
                        >
                            Tasks
                        </a>
                    </li>

                    {!token ? (
                        <button onClick={() => setShowLogin(true)}>
                            Sign In
                        </button>
                    ) : (
                        <div className="navbar-profile">
                            <img
                                src={assets.profile_icon}
                                alt="Profile"
                            />

                            <ul className="nav-profile-dropdown">
                                <li onClick={logout}>
                                    <img
                                        src={assets.logout_icon}
                                        alt=""
                                    />
                                    <p>Logout</p>
                                </li>
                            </ul>
                        </div>
                    )}

                </ul>
            </div>
        </div>
    );
};

export default Navbar;
