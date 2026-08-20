import React, { useState, useEffect } from 'react';

const DoctorsPage = () => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                setLoading(true);
                setError(null);
                // Note: Proxy in vite.config.js forwards '/api' requests to http://localhost:5000
                const response = await fetch('/api/v1/doctors');
                if (!response.ok) {
                    throw new Error(`Failed to fetch doctors: ${response.status} ${response.statusText}`);
                }
                const data = await response.json();
                setDoctors(data);
            } catch (err) {
                setError(err.message || 'An error occurred while fetching doctors.');
            } finally {
                setLoading(false);
            }
        };

        fetchDoctors();
    }, []);

    return (
        <div className="doctors-page-container">
            <div className="page-header">
                <h1>Meet Our Doctors</h1>
                <p>Find available experts and specialists at MedCare Plus</p>
            </div>

            {loading && (
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Loading doctor information, please wait...</p>
                </div>
            )}

            {error && (
                <div className="error-container">
                    <span className="error-icon">⚠️</span>
                    <h3>Something went wrong</h3>
                    <p className="error-message">{error}</p>
                </div>
            )}

            {!loading && !error && doctors.length === 0 && (
                <div className="empty-container">
                    <p>No doctors found or currently available.</p>
                </div>
            )}

            {!loading && !error && doctors.length > 0 && (
                <div className="doctors-grid">
                    {doctors.map((doctor, index) => (
                        <div className="doctor-card" key={doctor._id || doctor.id || index}>
                            <div className="doctor-avatar">
                                <span>🩺</span>
                            </div>
                            <div className="doctor-info">
                                <h3>{doctor.name}</h3>
                                <p className="specialisation"><strong>Speciality:</strong> {doctor.specialisation}</p>
                                <p className="email"><strong>Email:</strong> {doctor.email || 'N/A'}</p>
                                <div className="availability-wrapper">
                                    <span className={`status-pill ${doctor.available ? 'online' : 'offline'}`}>
                                        {doctor.available ? 'Available' : 'Unavailable'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default DoctorsPage;
