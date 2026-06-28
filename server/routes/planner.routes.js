const express = require("express");
const router = express.Router();
const plannerController = require("../controllers/planner.controller.js");
const {protect} = require("../middleware/auth.middleware.js");



//admin only
// POST api/planner/add-place
router.post("/add-place", plannerController.addPlace);



// @route   GET /api/planner/cities
// @desc    Gets a unique list of all cities in the database
router.get('/cities', plannerController.getCityList);



// @route   GET /api/planner/places
// @desc    Gets all places in a specific city (e.s., /api/planner/places?city=Kolkata)
router.get('/places', plannerController.getPlacesByCity);



// @route   POST /api/planner/my-list/add
// @desc    Adds a master place to a user's personal list
router.post('/my-list/add',protect, plannerController.addUserPlace);



// @route   GET /api/planner/my-list
// @desc    Gets a user's personal list 
router.get('/my-list',protect, plannerController.getMyList);



// @route   PATCH /api/planner/my-list/:itemId
// @desc    Updates the status of a specific item in a user's list
router.patch('/my-list/:itemId', protect, plannerController.updateUserPlaceStatus);



module.exports = router;