import React from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
    return (
        <header className="site-header">
            <div className="brand">For Simmi 💌</div>
            <nav className="nav-links">
                <NavLink to="/" className={({ isActive }) => isActive ? 'nav active' : 'nav'}>Home</NavLink>
                <NavLink to="/why" className={({ isActive }) => isActive ? 'nav active' : 'nav'}>Why</NavLink>
                <NavLink to="/surprise" className={({ isActive }) => isActive ? 'nav active' : 'nav'}>Surprise</NavLink>
            </nav>
        </header>
    );
}
