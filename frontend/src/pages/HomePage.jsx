import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div className="homepage-container">
            <div className="hero-section">
                <h1>Welcome to MedCare Plus</h1>
                <p className="hero-subtext">
                    Your trusted health partner. Manage your health and book appointments with top-rated medical specialists in just a few clicks.
                </p>
                <div className="hero-buttons">
                    <Link to="/booking" className="btn btn-primary">Book an Appointment</Link>
                    <Link to="/doctors" className="btn btn-secondary">Meet Our Doctors</Link>
                </div>
            </div>
            <div className="features-grid">
                <div className="feature-card">
                    <div className="feature-icon">🩺</div>
                    <h3>Expert Doctors</h3>
                    <p>Choose from our network of certified, highly qualified medical professionals across multiple specialisations.</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">📅</div>
                    <h3>Easy Booking</h3>
                    <p>Schedule, reschedule, or cancel appointments quickly. Choose date and convenient slot in seconds.</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">📁</div>
                    <h3>Patient Centric</h3>
                    <p>We maintain full client details, history, and records securely to ensure premium health care delivery.</p>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
