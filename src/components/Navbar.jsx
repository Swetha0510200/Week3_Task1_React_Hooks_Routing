import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">React<span>Flow</span></div>

            <div className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/users">Users</NavLink>
            </div>

            <div className="nav-profile">
                <div className="avatar">S</div>
                <span>Student</span>
            </div>
        </nav>
    );
}

export default Navbar;
