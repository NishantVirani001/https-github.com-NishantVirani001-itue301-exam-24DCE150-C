import React from 'react';

/**
 * AppointmentCard Component
 * Displays appointment details with dynamic styling based on the status.
 *
 * Props:
 * @param {string} patientName
 * @param {string} doctorName
 * @param {string} date
 * @param {string} timeSlot
 * @param {string} status ('confirmed', 'pending', 'cancelled')
 */
const AppointmentCard = ({ patientName, doctorName, date, timeSlot, status }) => {
    const normalizedStatus = status ? status.toLowerCase() : 'pending';

    return (
        <div className="appointment-card">
            <div className="appointment-header">
                <h3>Appointment Detail</h3>
                <span className={`status-badge status-${normalizedStatus}`}>
                    {normalizedStatus.charAt(0).toUpperCase() + normalizedStatus.slice(1)}
                </span>
            </div>
            <div className="appointment-body">
                <p><strong>Patient Name:</strong> {patientName}</p>
                <p><strong>Doctor:</strong> {doctorName}</p>
                <p><strong>Date:</strong> {new Date(date).toLocaleDateString()}</p>
                <p><strong>Time Slot:</strong> {timeSlot}</p>
            </div>
        </div>
    );
};

export default AppointmentCard;
