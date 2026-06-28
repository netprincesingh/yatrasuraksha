const Tourist = require('../models/tourist.model.js');
const crypto = require('crypto');









// @desc    Enter additional details for a tourist
// @route   POST /api/tourists/enter-details

exports.enterDetails = async (req, res) => {
    try{

        const tourist = req.user;
        const{
            
            emergencyContacts,
            country,
            image,
            arrivalDate,
            departureDate,
            purpose,
            currentLocation
        } = req.body;

        

        

        

        tourist.emergencyContacts = emergencyContacts || tourist.emergencyContacts;
        tourist.country = country || tourist.country;
        tourist.image = image || tourist.image;
        tourist.arrivalDate = arrivalDate || tourist.arrivalDate;
        tourist.departureDate = departureDate || tourist.departureDate;
        tourist.purpose = purpose || tourist.purpose;

        if(currentLocation && currentLocation.latitude && currentLocation.longitute)
        {
            tourist.currentLOcation = {
                type: "Point",
                coordinates: [currentLocation.longitute, currentLocation.latitude]
            };
        }

        await tourist.save();

        return res.status(200).json({
            message: "Tourist details updated succesfully",
            tourist: tourist
        });


    }
    catch(error)
    {
        console.log(error);
        return res.status(500).json({ message: "Server error while updating details"});
    }
};





// @desc    Get the logged-in tourist's profile
// @route   GET /api/tourists/me
// @access  Protected
exports.getMe = async (req, res) => {
   
    res.status(200).json(req.user);
};





// @desc    Get a specific tourist profile by Digital ID
// @route   GET /api/tourist/profile/:digitalId
// @access  Public (or Protected, you choose)
exports.getTouristProfile = async (req, res) => {
    try {
        // This is correct, as it's finding a user from the URL
        const { digitalId } = req.params;

        const tourist = await Tourist.findOne({ blockchainDigitalId: digitalId }).select('-password');

        if (!tourist) {
            return res.status(404).json({ message: "Tourist not found" });
        }
        
        return res.status(200).json(tourist);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error fetching profile" });
    }
};