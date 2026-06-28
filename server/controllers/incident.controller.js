const Incident = require('../models/incident.model.js');
const Tourist = require('../models/tourist.model.js');
const ReportedIncident = require("../models/reportedIncident.model.js");
const { getIo } = require('../services/socket.service.js');
const cloudinary = require('cloudinary').v2;




exports.triggerSOS = async (req, res) => {

    try {
        const { coordinates } = req.body;
        const tourist = req.user;

        if (!coordinates || !coordinates.latitude || !coordinates.longitude) {
            return res.status(400).json({ message: "coordinates are required." });
        }



        const newIncident = await Incident.create({
            tourist: tourist._id,
            location: {
                type: 'Point',
                coordinates: [coordinates.longitude, coordinates.latitude]
            }
        });

        const populatedIncident = await newIncident.populate('tourist', 'fullName mobile');
        const io = getIo();
        io.emit('new-sos-alert', populatedIncident);

        return res.status(201).json({ message: "SOS signal received." });

    } catch (error) {
        return res.status(500).json({ message: "Server error while triggering SOS." });
    }
};




// admin only
// @desc    Get all SOS incidents
// @route   GET /api/incidents/sos-list
exports.getAllIncidents = async (req, res) => {
    try {

        const incidents = await Incident.find({})

            .sort({ createdAt: -1 })

            .populate('tourist', 'fullName mobile passportOrAadhar');

        return res.status(200).json(incidents);

    } catch (error) {
        return res.status(500).json({ message: "Server error while fetching incidents." });
    }
};



// @desc    Report a new incident (uses ReportedIncident model)
// @route   POST /api/incidents/report
exports.createReportedIncident = async (req, res) => {

    try {
        const { coordinates, subject, description, imagePublicId } = req.body;

        if (!coordinates || !coordinates.latitude || !coordinates.longitude || !subject) {
            return res.status(400).json({ message: "coordinates, and subject are required" });

        }

        const tourist = req.user;



        const newIncidentReport = await ReportedIncident.create({
            reportedBy: tourist._id,
            location: {
                type: "Point",
                coordinates: [coordinates.longitude, coordinates.latitude]
            },
            subject: subject,
            description: description,
            imagePublicId: imagePublicId,
            
        });



        const populatedReport = await newIncidentReport.populate('reportedBy', "fullName mobile");

        const io = getIo();
        io.emit("new-incident-report", populatedReport);

        return res.status(201).json({
            message: "Incident reported successfully.",
            incident: populatedReport
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error while reporting incident." });
    }
}




// @desc    Get all *Reported* incidents (with Pagination)
// @route   GET /api/incidents/report-list
exports.getAllReportedIncidents = async (req, res) => {

    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        const skip = (page - 1) * limit;

        const totalCount = await ReportedIncident.countDocuments();

        const reports = await ReportedIncident.find({})
            .sort({ createdAt: -1 })
            .populate("reportedBy", "fullName mobile")
            .limit(limit)
            .skip(skip);



        return res.status(200).json({
            reports,
            currentPage: page,
            totalPages: Math.ceil(totalCount / limit)
        });
    }
    catch(error) {
        console.error(error); // Log the error
        return res.status(500).json({ message: "Server error while fetching reported incidents." });
    }

}







exports.getUploadSignature = (req, res) => {

    try {
        // Generate a timestamp in seconds
        const timestamp = Math.round((new Date()).getTime() / 1000);

        // Get the signature from Cloudinary's utility
        const signature = cloudinary.utils.api_sign_request(
            {
                timestamp: timestamp,
                folder: 'incident-reports', // Optional: The folder to upload to
                type: "private"
            },
            process.env.CLOUDINARY_API_SECRET
        );

        // Send back everything the app needs to upload
        res.status(200).json({
            timestamp,
            signature,
            apiKey: process.env.CLOUDINARY_API_KEY,
            cloudName: process.env.CLOUDINARY_CLOUD_NAME,
        });

    } catch (error) {
        console.error('Error getting upload signature:', error);
        res.status(500).json({ message: 'Server error' });
    }
};





















