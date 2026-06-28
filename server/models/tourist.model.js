const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');



const emergencyContactSchema = new mongoose.Schema({
    name: {type: String, required: true},
    phone: {type: String, required: true},
    relationShip: {type: String, required: true}
});


const touristSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    mobile: { type: String, required: true },
    address: { type: String, required: true },
    passportOrAadhar: { type: String, required: true, unique: true },
    
    blockchainDigitalId: { type: String, unique: true, sparse: true },

    passwordResetToken: String,
    passwordResetExpires: Date,


    emercencyContacts: [emergencyContactSchema],
    country: {type: String},
    image: {type: String},
    arrivalDate: {type: String},
    departureDate: {type: Date},
    purpose: {type: String},


    currentLocation:{
        type:{
            type: String,
            enum: ['Point'],  // 'location.type' must be 'Point'
            default: "Point"
        },
        coordinates: {
            type: [Number],
            default: [0,0]
        }
    }
}, { timestamps: true });



// --- Add 2dsphere index for geospatial queries ---
// This is CRITICAL for finding tourists by location
touristSchema.index({ currentLocation: '2dsphere' });



touristSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});




// Method to generate and hash password reset token
touristSchema.methods.getResetPasswordToken = function () {
    
    const resetToken = crypto.randomBytes(4).toString('hex');

    
    this.passwordResetToken = crypto
        .createHash('sha256')
        .update(resetToken)
        .digest('hex');

    
    this.passwordResetExpires = Date.now() + 10 * 60 * 1000;
    return resetToken;
};


// Method to compare passwords ---
touristSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};









const Tourist = mongoose.model('Tourist', touristSchema);
module.exports = Tourist;