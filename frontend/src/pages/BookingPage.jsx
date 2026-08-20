import React, { useState, useEffect } from 'react';
import AppointmentCard from '../components/AppointmentCard';

const BookingPage = () => {
    // Task 2: State management using at least two state values
    // State 1: Form details for patient and slot selection
    const [formData, setFormData] = useState({
        patientName: '',
        date: '',
        timeSlot: '',
        reason: ''
    });

    // State 2: Selected doctor model state
    const [selectedDoctorId, setSelectedDoctorId] = useState('');

    // Extra states for full feature functionality (Task 4/5 integrations)
    const [doctors, setDoctors] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [notification, setNotification] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Load doctors and existing appointments on mount
    useEffect(() => {
        const loadInitData = async () => {
            try {
                // Fetch doctor options for dropdown selection
                const docsRes = await fetch('/api/v1/doctors');
                if (docsRes.ok) {
                    const docsData = await docsRes.json();
                    setDoctors(docsData);
                }

                // Fetch existing appointments to display
                const appsRes = await fetch('/api/v1/appointments');
                if (appsRes.ok) {
                    const appsData = await appsRes.json();
                    setAppointments(appsData);
                }
            } catch (err) {
                console.error('Failed to load initial data:', err);
            }
        };

        loadInitData();
    }, []);

    // Form input handlers
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleDoctorChange = (e) => {
        setSelectedDoctorId(e.target.value);
    };

    // Submit appointment Handler
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.patientName || !selectedDoctorId || !formData.date || !formData.timeSlot) {
            setNotification({ type: 'error', message: 'Please fill out all required fields.' });
            return;
        }

        setIsSubmitting(true);
        setNotification(null);

        // Find the doctor name for immediate frontend rendering or mapping
        const docObj = doctors.find((d) => d._id === selectedDoctorId || d.id === selectedDoctorId);
        const doctorName = docObj ? docObj.name : 'Unknown Doctor';

        const payload = {
            patientName: formData.patientName,
            doctorName: doctorName, // Used for Task 3's in-memory storage structure
            doctorId: selectedDoctorId, // Used for Task 5 reference schema
            date: formData.date,
            timeSlot: formData.timeSlot,
            reason: formData.reason,
            status: 'pending' // default status
        };

        try {
            const response = await fetch('/api/v1/appointments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to book appointment. Core DB validation failed.');
            }

            setNotification({ type: 'success', message: 'Appointment booked successfully!' });

            // Reset form states
            setFormData({ patientName: '', date: '', timeSlot: '', reason: '' });
            setSelectedDoctorId('');

            // Refresh list
            const appsRes = await fetch('/api/v1/appointments');
            if (appsRes.ok) {
                const appsData = await appsRes.json();
                setAppointments(appsData);
            }
        } catch (err) {
            setNotification({ type: 'error', message: err.message });
        } finally {
            setIsSubmitting(false);
        }
    };

    // Find currently selected doctor name to demonstrate Task 2 dynamic reflection
    const currentDocObj = doctors.find((d) => d._id === selectedDoctorId || d.id === selectedDoctorId);
    const currentDocName = currentDocObj ? currentDocObj.name : '';

    return (
        <div className="booking-page-container">
            <div className="page-header">
                <h1>Book an Appointment</h1>
                <p>Fill out the form below to secure your session with our healthcare specialists.</p>
            </div>

            <div className="booking-grid">
                <div className="form-card">
                    <h2>Appointment Form</h2>

                    {/* Dynamic display of inputs reflecting real-time state changes (Task 2 Requirement) */}
                    <div className="live-preview-box">
                        <h4>Live Preview</h4>
                        <p><strong>Drafting for Patient:</strong> <span className="highlight-text">{formData.patientName || 'Not entered yet'}</span></p>
                        <p><strong>Selected Specialist:</strong> <span className="highlight-text">{currentDocName || 'Not selected yet'}</span></p>
                    </div>

                    {notification && (
                        <div className={`alert-box alert-${notification.type}`}>
                            {notification.message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="booking-form">
                        <div className="form-group">
                            <label htmlFor="patientName">Patient Full Name *</label>
                            <input
                                type="text"
                                id="patientName"
                                name="patientName"
                                value={formData.patientName}
                                onChange={handleInputChange}
                                placeholder="Enter patient full name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="doctorSelect">Consulting Doctor *</label>
                            <select
                                id="doctorSelect"
                                value={selectedDoctorId}
                                onChange={handleDoctorChange}
                                required
                            >
                                <option value="">-- Choose Doctor --</option>
                                {doctors.map((doc) => (
                                    <option key={doc._id || doc.id} value={doc._id || doc.id}>
                                        {doc.name} ({doc.specialisation})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="bookingDate">Preferred Date *</label>
                                <input
                                    type="date"
                                    id="bookingDate"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="timeSlot">Preferred Time Slot *</label>
                                <select
                                    id="timeSlot"
                                    name="timeSlot"
                                    value={formData.timeSlot}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="">-- Choose Slot --</option>
                                    <option value="09:00 AM - 10:00 AM">09:00 AM - 10:00 AM</option>
                                    <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                                    <option value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</option>
                                    <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                                    <option value="03:00 PM - 04:00 PM">03:00 PM - 04:00 PM</option>
                                    <option value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="reason">Reason for Visit (Max 300 Characters)</label>
                            <textarea
                                id="reason"
                                name="reason"
                                value={formData.reason}
                                onChange={handleInputChange}
                                rows="3"
                                maxLength="300"
                                placeholder="Briefly explain your health concerns..."
                            />
                            <small className="help-text">
                                {formData.reason.length} / 300 recommended chars.
                            </small>
                        </div>

                        <button type="submit" className="btn btn-primary btn-block" disabled={isSubmitting}>
                            {isSubmitting ? 'Processing booking...' : 'Confirm Appointment'}
                        </button>
                    </form>
                </div>

                <div className="appointments-list-pane">
                    <h2>Scheduled Appointments ({appointments.length})</h2>

                    <div className="cards-scroll-container">
                        {appointments.length === 0 ? (
                            <div className="empty-appointments">
                                <p>No appointments scheduled yet. Form submissions will display here.</p>
                            </div>
                        ) : (
                            appointments.map((app, index) => (
                                <AppointmentCard
                                    key={app._id || app.id || index}
                                    patientName={app.patientName || (app.patientId && app.patientId.name) || 'N/A'}
                                    doctorName={app.doctorName || (app.doctorId && app.doctorId.name) || 'N/A'}
                                    date={app.date}
                                    timeSlot={app.timeSlot}
                                    status={app.status || 'pending'}
                                />
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
