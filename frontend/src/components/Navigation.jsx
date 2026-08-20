import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation = () => {
    return (
        <nav className="nav-container">
            <div className="nav-logo">
                <h2>MedCare <span>Plus</span></h2>
            </div>
            <ul className="nav-links">
                <li>
                    <NavLink to="/" end className="nav-link">Home</NavLink>
                </li>
                <li>
                    <NavLink to="/doctors" className="nav-link">Doctors</NavLink>
                </li>
                <li>
                    <NavLink to="/booking" className="nav-link">Book Appointment</NavLink>
                </li>
            </ul>
        </nav>
    );
};

export default Navigation;
