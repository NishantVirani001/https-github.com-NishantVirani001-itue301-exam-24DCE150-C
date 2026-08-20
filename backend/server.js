const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Log every request before parsers or routes can short-circuit it.
const requestLogger = (req, res, next) => {
    console.log(`[${req.method}] ${req.path} [${new Date().toISOString()}]`);
    next();
};

app.use(requestLogger);
app.use(cors());
app.use(express.json());

// Task 3/4 intentionally use API-owned data; Task 5's Mongoose implementation
// is exercised separately by testSchema.js and does not block the REST demo.
const doctors = [
    { id: 'doctor-1', name: 'Dr. Rajesh Kumar', email: 'rajesh.kumar@medcare.com', specialisation: 'Cardiology', available: true },
    { id: 'doctor-2', name: 'Dr. Sneha Sharma', email: 'sneha.sharma@medcare.com', specialisation: 'Pediatrics', available: true },
    { id: 'doctor-3', name: 'Dr. Amit Patel', email: 'amit.patel@medcare.com', specialisation: 'Orthopedics', available: false },
    { id: 'doctor-4', name: 'Dr. Priya Mehta', email: 'priya.mehta@medcare.com', specialisation: 'Dermatology', available: true }
];
const appointments = [];

const MONGO_URI = process.env.MONGO_URI;
if (MONGO_URI) {
    mongoose.connect(MONGO_URI)
        .then(() => console.log('Connected to MongoDB successfully.'))
        .catch((err) => console.error('MongoDB connection unavailable:', err.message));
} else {
    console.warn('MONGO_URI is not configured; REST API is running with in-memory data.');
}

// REST endpoints for the exam's in-memory API flow.

// GET /api/v1/doctors - Return all doctors
app.get('/api/v1/doctors', async (req, res, next) => {
    try {
        res.status(200).json(doctors);
    } catch (err) {
        next(err);
    }
});

// GET /api/v1/appointments - Return all scheduled appointments
app.get('/api/v1/appointments', async (req, res, next) => {
    try {
        res.status(200).json(appointments);
    } catch (err) {
        next(err);
    }
});

// POST /api/v1/appointments - Create a new appointment
// Create an appointment with API-level validation.
app.post('/api/v1/appointments', async (req, res, next) => {
    try {
        const { patientName, doctorId, date, timeSlot, reason, status } = req.body;

        // Validate request parameter constraints
        if (!patientName) {
            return res.status(400).json({ error: 'Patient name is required' });
        }
        if (!doctorId) {
            return res.status(400).json({ error: 'Doctor ID is required' });
        }
        if (!date) {
            return res.status(400).json({ error: 'Date is required' });
        }
        if (!timeSlot) {
            return res.status(400).json({ error: 'Time slot is required' });
        }

        const doctorExists = doctors.find((doctor) => doctor.id === doctorId);
        if (!doctorExists) {
            return res.status(404).json({ error: `Doctor with ID ${doctorId} not found` });
        }

        const appointmentStatus = status || 'pending';
        if (!['pending', 'confirmed', 'cancelled'].includes(appointmentStatus)) {
            return res.status(400).json({ error: 'Status must be pending, confirmed or cancelled' });
        }
        if (reason && reason.length > 300) {
            return res.status(400).json({ error: 'Reason cannot exceed 300 characters' });
        }

        const appointment = {
            id: `appointment-${appointments.length + 1}`,
            patientName,
            doctorName: doctorExists.name,
            doctorId,
            date,
            timeSlot,
            reason: reason || '',
            status: appointmentStatus
        };
        appointments.push(appointment);
        res.status(201).json(appointment);
    } catch (err) {
        // Pass validation errors to error handling middleware
        next(err);
    }
});

// 3. Global Error Handling Middleware (Task 3 Requirement)
// Returns structured JSON responses instead of raw stacks
app.use((err, req, res, next) => {
    console.error('Error caught by error-handling middleware:', err.message);

    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ error: 'Request body must contain valid JSON' });
    }

    // Mongoose validation errors format
    if (err.name === 'ValidationError') {
        const errorDetails = Object.values(err.errors).map(val => val.message);
        return res.status(400).json({
            error: 'Validation failed',
            details: errorDetails
        });
    }

    // Mongoose CastError (e.g. invalid ObjectIds)
    if (err.name === 'CastError') {
        return res.status(400).json({
            error: `Invalid format for field ${err.path}: ${err.value}`
        });
    }

    // Mongo duplicate key error
    if (err.code === 11000) {
        return res.status(400).json({
            error: 'Duplicate field value entered',
            details: [`${Object.keys(err.keyValue)} must be unique`]
        });
    }

    // Do not expose raw server or database messages to clients.
    res.status(err.status || 500).json({
        error: 'Internal server error'
    });
});

// Start listening
app.listen(PORT, () => {
    console.log(`Express server running on http://localhost:${PORT}`);
});
