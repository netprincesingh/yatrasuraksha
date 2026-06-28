const express = require('express');
const router = express.Router();
const touristController = require('../controllers/tourist.controller.js');
const {protect} = require("../middleware/auth.middleware.js");


//route to add/update tourist details after registration
router.post("/enter-details",protect, touristController.enterDetails);

router.get("/me", protect, touristController.getMe);




// admin only
//Route to get a tourist's profile by their digital ID
// :digitalId make it a URL parameter
router.get("/profile/:digitalId", touristController.getTouristProfile);







module.exports = router;