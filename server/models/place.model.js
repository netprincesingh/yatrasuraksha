const mongoose = require('mongoose');

// This schema defines the Master List of all places (destinations)
// managed by the Admin.
const placeSchema = new mongoose.Schema({
    name: {
        en: { type: String, required: true },
        local: { type: String }, // Local language name
    },
    city: {
        type: String,
        required: true,
        index: true // Add index to speed up queries by city
    },
    image: {
        type: String, // URL to the image
    },
    description: {
        type: String,
    },
    rating: {
        type: Number,
        min: 0,
        max: 5,
    },
    safety: {
        level: { type: String }, // e.g., 'high', 'medium', 'low'
        label: { type: String }, // e.g., 'High Safety', 'Be Cautious'
    },
    visitDuration: {
        type: String, // e.g., "2-3 hours"
    },
    entryFee: {
        type: String, // Flexible string to hold "₹30 for Indians..."
    },
    timings: {
        type: String, // e.g., "10:00 AM - 6:00 PM (Closed Mondays)"
    },
    safetyTips: {
        type: [String],
    },
    cautions: {
        type: [String],
    },
    location: {
        area: { type: String }, // e.g., "Central Kolkata"
        
        // Storing the coordinates in the proper GeoJSON format
        geo: {
            type: {
                type: String,
                enum: ['Point'],
                required: true,
            },
            coordinates: {
                type: [Number], // [longitude, latitude]
                required: true,
            },
        }
    }
}, {
    timestamps: true
});

// Create a unique compound index to prevent duplicate entries
// (e.g., cannot have "Victoria Memorial" in "Kolkata" twice)
placeSchema.index({ 'name.en': 1, city: 1 }, { unique: true });

// Create 2dsphere index for geospatial queries (e.g., "find places near me")
placeSchema.index({ 'location.geo': '2dsphere' });


const Place = mongoose.model('Place', placeSchema);
module.exports = Place;
