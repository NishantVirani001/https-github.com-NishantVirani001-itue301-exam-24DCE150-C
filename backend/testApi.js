const http = require('http');

function makeRequest(options, postData = null) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';
            res.setEncoding('utf8');

            res.on('data', (chunk) => {
                body += chunk;
            });

            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    headers: res.headers,
                    body: body ? JSON.parse(body) : null
                });
            });
        });

        req.on('error', (err) => {
            reject(err);
        });

        if (postData) {
            req.write(JSON.stringify(postData));
        }
        req.end();
    });
}

async function runTests() {
    console.log('--- STARTING REST API INTEGRATION MANUAL TEST ---');

    // 1. Test GET /api/v1/doctors
    console.log('\nTesting GET http://localhost:5000/api/v1/doctors...');
    try {
        const res = await makeRequest({
            hostname: '127.0.0.1',
            port: 5000,
            path: '/api/v1/doctors',
            method: 'GET'
        });
        console.log(`Status Code: ${res.statusCode}`);
        console.log('Response Body (first 2 docs):', res.body ? res.body.slice(0, 2) : 'Empty');
    } catch (err) {
        console.error('Error GET /doctors:', err.message);
    }

    // 2. Test POST /api/v1/appointments (Dynamic verification)
    console.log('\nTesting POST http://localhost:5000/api/v1/appointments...');
    try {
        // Find available/unavailable doctors first to get valid IDs
        const docsRes = await makeRequest({
            hostname: '127.0.0.1',
            port: 5000,
            path: '/api/v1/doctors',
            method: 'GET'
        });
        const unavailableDoc = docsRes.body.find(d => !d.available);
        const availableDoc = docsRes.body.find(d => d.available);

        if (availableDoc) {
            console.log(`Booking with AVAILABLE doctor (Name: ${availableDoc.name})...`);
            const res = await makeRequest({
                hostname: '127.0.0.1',
                port: 5000,
                path: '/api/v1/appointments',
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            }, {
                patientName: 'Alex Chen',
                doctorId: availableDoc._id || availableDoc.id,
                date: '2026-08-28',
                timeSlot: '02:00 PM - 03:00 PM',
                reason: 'Standard eye checkup.'
            });
            console.log(`Status Code: ${res.statusCode}, Appointment Status: ${res.body.status}`);
        }

        if (unavailableDoc) {
            console.log(`Booking with UNAVAILABLE doctor (Name: ${unavailableDoc.name})...`);
            const res = await makeRequest({
                hostname: '127.0.0.1',
                port: 5000,
                path: '/api/v1/appointments',
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            }, {
                patientName: 'Bob Harris',
                doctorId: unavailableDoc._id || unavailableDoc.id,
                date: '2026-08-29',
                timeSlot: '03:00 PM - 04:00 PM',
                reason: 'Orthopedics checkup.'
            });
            console.log(`Status Code: ${res.statusCode}, Appointment Status: ${res.body.status}`);
        }
    } catch (err) {
        console.error('Error POST /appointments:', err.message);
    }

    // 3. Test GET /api/v1/appointments
    console.log('\nTesting GET http://localhost:5000/api/v1/appointments...');
    try {
        const res = await makeRequest({
            hostname: '127.0.0.1',
            port: 5000,
            path: '/api/v1/appointments',
            method: 'GET'
        });
        console.log(`Status Code: ${res.statusCode}`);
        console.log(`Response Body (Total Appointments: ${res.body ? res.body.length : 0})`);
        console.log('Recent Appointment:', res.body && res.body.length > 0 ? JSON.stringify(res.body[res.body.length - 1], null, 2) : 'None');
    } catch (err) {
        console.error('Error GET /appointments:', err.message);
    }
}

runTests();
