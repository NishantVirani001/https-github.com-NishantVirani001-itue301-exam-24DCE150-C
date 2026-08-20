const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient',
        required: [true, 'Patient Reference (patientId) is required']
    },
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor',
        required: [true, 'Doctor Reference (doctorId) is required']
    },
    date: {
        type: Date,
        required: [true, 'Appointment date is required']
    },
    timeSlot: {
        type: String,
        required: [true, 'Time slot is required']
    },
    status: {
        type: String,
        enum: {
            values: ['pending', 'confirmed', 'cancelled'],
            message: 'Invalid status: {VALUE}. Must be pending, confirmed or cancelled'
        },
        default: 'pending'
    },
    reason: {
        type: String,
        maxlength: [300, 'Reason cannot exceed 300 characters']
    }
});

module.exports = mongoose.model('Appointment', AppointmentSchema);
