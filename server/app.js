const express = require('express');
const cors = require('cors');
const app = express();



// --- Middleware ---
// Allows requests from different origins (like your frontend)
app.use(cors());

// Parses incoming JSON data from request bodies
app.use(express.json());

// Parses incoming form data
app.use(express.urlencoded({ extended: true }));




// --- Route Imports ---
const touristRoutes = require('./routes/tourist.routes.js');
const incidentRoutes = require('./routes/incident.routes.js');
const plannerRoutes = require("./routes/planner.routes.js");
const authRoutes = require('./routes/auth.routes.js');
const adminRoutes = require('./routes/admin.routes.js');




// --- API Route Declarations ---
// Any URL starting with /api/tourists will be handled by touristRoutes
app.use('/api/tourist', touristRoutes);

// Any URL starting with /api/incidents will be handled by incidentRoutes
app.use('/api/incidents', incidentRoutes);


// Any URL starting with /api/planner will be handled by incidentRoutes
app.use('/api/planner', plannerRoutes);



// All auth routes will be prefixed with /api/auth
app.use('/api/auth', authRoutes);


app.use('/api/admin', adminRoutes);


module.exports = app;