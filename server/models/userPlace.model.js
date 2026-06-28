const mongoose = require('mongoose');


const userPlaceSchema = new mongoose.Schema({

    // The tourist who this item belongs to
    tourist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Tourist',
        required: true,
    },
    

    place: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Place',
        required: true,
    },

    // The user's personal status for this place
    status: {
        type: String,
        enum: ['Visited', 'Not Visited'],
        default: 'Not Visited',
    }
}, {
    timestamps: true
});


// This prevents a user from adding the *exact same place* to their list twice.
userPlaceSchema.index({ tourist: 1, place: 1 }, { unique: true });

const UserPlace = mongoose.model('UserPlace', userPlaceSchema);
module.exports = UserPlace;
