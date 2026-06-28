const mongoose = require('mongoose');



const incidentSchema = new mongoose.Schema({

    tourist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Tourist',
        required: true,
    },

    location: {
        type: {
            type: String,
            enum: ['Point'],
            required: true,
        },
        coordinates: {
            type: [Number], // [longitude, latitude]
            required: true,
        },
    },

    status: {
        type: String,
        default: 'Active',
    }

    
}, { timestamps: true });





const Incident = mongoose.model('Incident', incidentSchema);
module.exports = Incident;