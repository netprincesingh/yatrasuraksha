const express = require('express');
const router = express.Router();
const incidentController = require('../controllers/incident.controller.js');

const {protect} = require("../middleware/auth.middleware.js");




//  POST /api/incidents/trigger-sos
router.post('/trigger-sos', protect, incidentController.triggerSOS);




//admin only
//  GET /api/incidents/sos-list       --it will give list of all sos alert
router.get('/sos-list', incidentController.getAllIncidents);



// POST /api/incidents/report
router.post("/report",protect,  incidentController.createReportedIncident);



//admin only
// GET /api/incidents/reports
// This route gets all *Reported* incidents (with pagination)
//http://localhost:8000/api/incidents/report-list?page=2&limit=5
router.get('/report-list', incidentController.getAllReportedIncidents);




// to get signature for img upload to cloudnary
// /api/incidents/upload-signature
router.post('/upload-signature', protect, incidentController.getUploadSignature);






module.exports = router;