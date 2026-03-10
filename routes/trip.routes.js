const express = require('express');
const TripController = require('../controller/trip.controller');

const router = express.Router();

router.get('/', TripController.getUserTrips);
router.post('/', TripController.createTrip);
router.delete('/:id', TripController.deleteTrip);

module.exports = router;