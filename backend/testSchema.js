const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const Patient = require('./models/Patient');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');

const MONGO_URI = process.env.MONGO_URI;

async function runDemo() {
    console.log('--- STARTING SCHEMA VALIDATION DEMONSTRATION ---');
    if (!MONGO_URI) {
        console.error('MONGO_URI is not configured. Add it to backend/.env before running this demo.');
        return;
    }
    console.log(`Connecting to database configured by backend/.env`);

    try {
        await mongoose.connect(MONGO_URI);
        console.log('Database connected successfully.\n');

        // Clean up test collections for fresh run
        console.log('Cleaning up directories...');
        await Patient.deleteMany({ email: /@demomail\.com$/ });
        console.log('Cleanup completed.\n');

        // ==========================================
        // DEMO 1: SUCCESSFUL INSERT
        // ==========================================
        console.log('--- DEMO 1: Creating valid Patient, Doctor, and Appointment ---');

        // 1. Create a Patient
        const patientObj = new Patient({
            name: 'Jane Doe',
            email: 'jane.doe@demomail.com',
            phone: '9876543210',
            bloodGroup: 'AB+',
            age: 28
        });
        const savedPatient = await patientObj.save();
        console.log(`[Success] Saved Patient: ${savedPatient.name} (ID: ${savedPatient._id})`);

        // 2. Create a Doctor
        const doctorObj = new Doctor({
            name: 'Dr. Sarah Connor',
            email: 'sarah.connor@demomail.com',
            specialisation: 'Neurology',
            available: true
        });
        const savedDoctor = await doctorObj.save();
        console.log(`[Success] Saved Doctor: ${savedDoctor.name} (ID: ${savedDoctor._id})`);

        // 3. Book an Appointment
        const appointmentObj = new Appointment({
            patientId: savedPatient._id,
            doctorId: savedDoctor._id,
            date: new Date('2026-08-25'),
            timeSlot: '11:00 AM - 12:00 PM',
            status: 'confirmed',
            reason: 'Routine brain scan checkup.'
        });
        const savedAppointment = await appointmentObj.save();
        console.log(`[Success] Saved Appointment (ID: ${savedAppointment._id})`);
        console.log(`          Date: ${savedAppointment.date.toISOString().split('T')[0]}, Slot: ${savedAppointment.timeSlot}\n`);


        // ==========================================
        // DEMO 2: SCHEMA VALIDATION FAILURES
        // ==========================================
        console.log('--- DEMO 2: Triggering Schema Validation Failures ---');

        // Case A: Missing required field (Patient Name)
        try {
            console.log('Case A: Submitting Patient without name...');
            const p = new Patient({
                email: 'missingname@demomail.com',
                age: 40
            });
            await p.save();
        } catch (err) {
            console.log('❌ Caught Expected ValidationError:');
            printStructuredError(err);
        }

        // Case B: Invalid blood group
        try {
            console.log('Case B: Submitting Patient with invalid blood group (X+)...');
            const p = new Patient({
                name: 'Alex Mercer',
                email: 'alex.mercer@demomail.com',
                bloodGroup: 'X+'
            });
            await p.save();
        } catch (err) {
            console.log('❌ Caught Expected ValidationError:');
            printStructuredError(err);
        }

        // Case C: Invalid appointment status
        try {
            console.log('Case C: Booking appointment with invalid status (completed)...');
            const app = new Appointment({
                patientId: savedPatient._id,
                doctorId: savedDoctor._id,
                date: new Date(),
                timeSlot: '02:00 PM - 03:00 PM',
                status: 'completed', // Not in enum
                reason: 'Regular consultation'
            });
            await app.save();
        } catch (err) {
            console.log('❌ Caught Expected ValidationError:');
            printStructuredError(err);
        }

        // Case D: Reason exceeding 300 characters
        try {
            console.log('Case D: Booking appointment with reason exceeding 300 characters...');
            const superLongReason = 'a'.repeat(305);
            const app = new Appointment({
                patientId: savedPatient._id,
                doctorId: savedDoctor._id,
                date: new Date(),
                timeSlot: '02:00 PM - 03:00 PM',
                status: 'pending',
                reason: superLongReason
            });
            await app.save();
        } catch (err) {
            console.log('❌ Caught Expected ValidationError:');
            printStructuredError(err);
        }

    } catch (globalErr) {
        console.error('Unexpected error running script:', globalErr);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnecting from database. Demo ended.');
    }
}

// Utility to print validation errors in clean JSON, mimicking Express handler response
function printStructuredError(err) {
    if (err.name === 'ValidationError') {
        const errorDetails = Object.values(err.errors).map(val => val.message);
        console.log(JSON.stringify({
            error: 'Validation failed',
            details: errorDetails
        }, null, 2));
    } else {
        console.log(err.message);
    }
    console.log('----------------------------------------------------');
}

runDemo();
