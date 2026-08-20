# MedCare Plus - Hospital Appointment System

MedCare Plus is a Hospital Appointment System developed as part of Advanced Web Development Frameworks (ITUE301) SET A Practical Examination. The system allows managing basic information about patients, doctors, and booking appointments dynamically.

## Submission Setup Summary

1. **Project name:** MedCare Plus - Hospital Appointment System
2. **Frontend setup and run command:** Run `npm install`, then `npm run dev` inside `frontend/`.
3. **Backend setup and run command:** Run `npm install`, then `npm start` inside `backend/`.
4. **MongoDB setup:** Start a local MongoDB service on port `27017`, or provide a MongoDB connection URI in `backend/.env`.
5. **Required environment variables:** Set `PORT` and `MONGO_URI` in `backend/.env`, using `.env.example` as the template.

## Project Structure
```
itue301-exam-24DCE150-A/
│
├── frontend/                 # Vite + React Client
│   ├── src/
│   │   ├── components/       # Reusable React components (AppointmentCard, Navigation)
│   │   ├── pages/            # Page layouts (HomePage, DoctorsPage, BookingPage)
│   │   ├── App.jsx           # App routing config
│   │   ├── main.jsx          # Bootstrap wrapper
│   │   └── index.css         # Custom styling (vanilla CSS, status colors)
│   ├── package.json
│   └── vite.config.js        # Vite config with backend server API proxy
│
├── backend/                  # Node.js + Express + Mongoose Server
│   ├── models/               # MongoDB Mongoose validation schemas
│   │   ├── Patient.js
│   │   ├── Doctor.js
│   │   └── Appointment.js
│   ├── server.js             # Core Express startup and API endpoints
│   ├── testSchema.js         # Mongoose schema validation demonstrator script
│   ├── testApi.js            # Rest integration test runner script
│   └── package.json
│
├── .env.example              # Sample environment configuration template
├── .gitignore                # Node and build outputs exclusion config
└── README.md                 # Project instructions manual
```

---

## 1. Required Environment Variables

The project uses environment variables loaded from `backend/.env`. Copy the root `.env.example` into that location and set:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/hospital-db
```

---

## 2. MongoDB Setup
1. Ensure your MongoDB Daemon or MongoDB Service is running locally (default port: `27017`).
   - On Windows: Check utilizing PowerShell `Get-Service -Name MongoDB`.
2. Connect using MongoDB Compass or Mongo Shell with the URI configured in `backend/.env`.
3. The REST exam endpoints use server-side API data so the React demonstration remains available even when MongoDB is offline. The Mongoose models and `testSchema.js` provide the separate schema and validation demonstration.

---

## 3. Backend Setup & Run Command
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Run the development server (automatically loads nodemon if installed or standard node server):
   ```bash
   npm run dev
   # OR start normally:
   npm start
   ```
   The server listens on `http://localhost:5000`. When MongoDB is running, it also reports a successful Mongoose connection.

### 4. Running Backend Schema Validator Demonstration
A pre-coded sandbox validation script is provided. Execute it to see schema constraints (valid insertions, missing required names, bad blood types, long reasons):
```bash
node testSchema.js
```

---

## 5. Frontend Setup & Run Command
1. Open a terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Run the client application launcher:
   ```bash
   npm run dev
   ```
4. Access the web app in the browser at the URL printed by Vite, normally `http://localhost:5173/`.

---

## 6. API Endpoints Map
| Method | Endpoint | Description |
|---|---|---|
| **GET** | `/api/v1/doctors` | Retrieve doctor profiles from the Express API |
| **GET** | `/api/v1/appointments` | Retrieve scheduled appointments |
| **POST** | `/api/v1/appointments` | Validate and create an appointment (returns `201`) |

## 7. Testing

Run the API integration checks while the backend is running:

```bash
cd backend
node testApi.js
```

Run the Mongoose success and validation demonstration with MongoDB available:

```bash
node testSchema.js
```

The frontend can be production-checked with `npm run build` from `frontend/`.

## 8. Exam Coverage

- React Router provides `/`, `/doctors`, and `/booking` without full-page reloads.
- `DoctorsPage` consumes the Express doctors endpoint with loading, success, and error states.
- `BookingPage` uses `useState` and renders live patient and doctor selections.
- `AppointmentCard` receives and displays patient, doctor, date, time slot, and status props.
- Express applies global request logging and places structured error handling last.
- Mongoose models define Patient, Doctor, and Appointment references and validation rules.
