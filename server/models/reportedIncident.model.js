const mongoose = require('mongoose');

const reportedIncidentSchema = new mongoose.Schema({

    reportedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tourist",
        required: true,
    },
    location: {
        type: {
            type: String,
            enum: ["Point"],
            required: true,
        },
        coordinates:{
            type: [Number],
            required: true,
        },
    },
    subject: {
        type: String,
        required: true,
    },
    description: {
        type: String,

    },
   
    imagePublicId: {
    type: String,

  },
    status:{
        type: String,
        default: "Pending Review",
        enum: ["Pending Review", "Verified", "Resolved", "Dismissed"]
    }
},{timestamps: true});



reportedIncidentSchema.index({ location: '2dsphere' });

const ReportedIncident = mongoose.model('ReportedIncident', reportedIncidentSchema);
module.exports = ReportedIncident;