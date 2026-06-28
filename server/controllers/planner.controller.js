const Place = require("../models/place.model.js");
const Tourist = require("../models/tourist.model.js");
const UserPlace = require('../models/userPlace.model.js');

// @desc    Add a new place to a tourist's planner
// @route   POST /api/planner/add-place

exports.addPlace = async(req, res) => {

    try{

        const {
            name,
            city,
            image,
            description,
            rating,
            safety,
            visitDuration,
            entryFee,
            timings,
            safetyTips,
            cautions,
            location
        } = req.body;

        if(!name || !name.en || !city || !location || !location.coordinates)
        {
            return res.status(400).json({
                message: "Missing required fields: name.en, city, and location.coordinates are missing"
            });

        }


        // Convert the user-friendly {lat, lon} object into the
        // database-friendly GeoJSON [lon, lat] array.
        const geoData = {
            type: 'Point',
            coordinates: [
                location.coordinates.longitude,
                location.coordinates.latitude
            ]
        };

        const newPlace = new Place({
            name,
            city,
            image,
            description,
            rating,
            safety,
            visitDuration,
            entryFee,
            timings,
            safetyTips,
            cautions,
            location: {
                area: location.area,
                geo: geoData 
            }
        });

        await newPlace.save();

        return res.status(201).json({
            message: "Place added to database successfully.",
            place: newPlace
        });


    }
    catch(error)
    {
        if(error.code === 11000)
        {
            return res.status(409).json({
                message: `A place with the name "${req.body.name.en}" already exists in "${req.body.city}".`
            });
        }
        console.error(error);
        return res.status(500).json({ message: "Server error while adding place." });
        
    }
};







// @desc    Get a unique list of all cities
// @route   GET /api/planner/cities
exports.getCityList = async (req, res) => {
    try{
        const cities = await Place.distinct("city");
        if (!cities) {
            return res.status(404).json({ message: "No cities found." });
        }

        // Sort the cities alphabetically for a better user experience
        cities.sort();

        
        return res.status(200).json({ cities: cities });
    }
    catch(error)
    {
        console.error(error);
        return res.status(500).json({ message: "Server error while fetching city list." });
    }
}







// @desc    Get all places for a specific city
// @route   GET /api/planner/places
exports.getPlacesByCity = async (req, res) => {
    try {
        // Get the city from the query parameter (e.g., /places?city=Kolkata)
        const { city } = req.query;

        
        if (!city) {
            return res.status(400).json({ message: "A 'city' query parameter is required." });
        }

        
        const places = await Place.find({ city: city })
            

        
        return res.status(200).json({ places: places });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error while fetching places." });
    }
};











// @desc    Add a place to a user's personal "todo" list
// @route   POST /api/planner/my-list/add
exports.addUserPlace = async (req, res) => {
    try {
        const {  placeId } = req.body; // placeId is the _id of the master Place

        
        if ( !placeId) {
            return res.status(400).json({ message: "placeId are required." });
        }

        
        const tourist = req.user;
        

        //(Optional but recommended) Check if the master place exists
        const place = await Place.findById(placeId);
        if (!place) {
            return res.status(404).json({ message: "Place not found." });
        }

        
        const newUserPlace = new UserPlace({
            tourist: tourist._id,
            place: place._id
            // status defaults to 'Not Visited'
        });

        await newUserPlace.save();

        
        return res.status(201).json({
            message: "Place added to your list.",
            item: newUserPlace
        });

    } catch (error) {
        
        if (error.code === 11000) {
            return res.status(409).json({ 
                message: "This place is already in your list."
            });
        }
        console.error(error);
        return res.status(500).json({ message: "Server error while adding to list." });
    }
};


// @desc    Get a user's personal "todo" list
// @route   GET /api/planner/my-list
exports.getMyList = async (req, res) => {
    try {
        const tourist = req.user;

        
       

        
        

        
        //    Then, populate the 'place' field with details from the Place collection.
        const myList = await UserPlace.find({ tourist: tourist._id })
            .sort({ createdAt: -1 }) // Show most recent additions first
            .populate({
                path: 'place',
                select: 'name city image rating safety.label location.area visitDuration' // Select only the fields you need
            });

       
        return res.status(200).json({ myList: myList });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error while fetching your list." });
    }
};






// @desc    Update the status of a user's list item
// @route   PATCH /api/planner/my-list/:itemId
exports.updateUserPlaceStatus = async (req, res) => {
    try {
        const { itemId } = req.params; // The _id of the UserPlace item
        const {  status } = req.body;

       
        if ( !status) {
            return res.status(400).json({ message: "status are required." });
        }

       
        if (!['Visited', 'Not Visited'].includes(status)) {
            return res.status(400).json({ message: "Status must be either 'Visited' or 'Not Visited'." });
        }

        
        const tourist = req.user;
        

        //Find the item *and* verify the tourist owns it
        // This is a critical security check.
        const item = await UserPlace.findOne({
            _id: itemId,
            tourist: tourist._id // Verifies ownership
        });

        if (!item) {
            return res.status(404).json({ message: "List item not found or you do not have permission to edit it." });
        }

        // Update the status and save
        item.status = status;
        await item.save();

        // 6. Return the updated item (populating the place details again)
        const updatedItem = await UserPlace.findById(item._id)
            .populate({
                path: 'place',
                select: 'name city image rating'
            });

        return res.status(200).json({
            message: "Status updated successfully.",
            item: updatedItem
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error while updating status." });
    }
};















