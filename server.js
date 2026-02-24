const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Request Logger (Production Practice)
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

/* ------------------ SAMPLE DATABASE ------------------ */

let patients = [
    { id: 1, name: "Rahul Sharma", age: 30, disease: "Fever" },
    { id: 2, name: "Priya Singh", age: 25, disease: "Flu" },
    { id: 2, name: "Lalbahdur Patel", age: 35, disease: "Typhoid" }
];

let doctors = [
    { id: 1, name: "Dr. Abhinav Akhilesh Upadhyay", specialization: "Cardiologist" },
    { id: 2, name: "Dr. Vishal Kumar Gupta", specialization: "Dermatologist" },
    { id: 3, name: "Dr. Shivangi Dubey", specialization: "Gynocologist" }
];

let appointments = [
    { id: 1, patient: "Rahul Sharma", doctor: "Dr. Abhinav Akhilesh Upadhyay", date: "2026-02-25" }
];

/* ------------------ ROUTES ------------------ */

// Home
app.get('/', (req, res) => {
    res.send("🏥 Hospital Management Microservice Running");
});

// Health Check
app.get('/api/v1/health', (req, res) => {
    res.json({
        status: "UP",
        service: "hospital-microservice",
        time: new Date()
    });
});

// Get all patients
app.get('/api/v1/patients', (req, res) => {
    res.json(patients);
});

// Get patient by ID
app.get('/api/v1/patients/:id', (req, res) => {
    const patient = patients.find(p => p.id == req.params.id);
    if (!patient) return res.status(404).send("Patient not found");
    res.json(patient);
});

// Add patient
app.post('/api/v1/patients/add', (req, res) => {
    const newPatient = {
        id: patients.length + 1,
        name: req.body.name,
        age: req.body.age,
        disease: req.body.disease
    };
    patients.push(newPatient);
    res.json(newPatient);
});

// Doctors list
app.get('/api/v1/doctors', (req, res) => {
    res.json(doctors);
});

// Appointments list
app.get('/api/v1/appointments', (req, res) => {
    res.json(appointments);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});