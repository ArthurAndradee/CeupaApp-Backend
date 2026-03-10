const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
    userName: { 
        type: String, 
        required: true 
    },
    startDate: { 
        type: Date, 
        required: true 
    },
    endDate: { 
        type: Date, 
        required: true 
    }
}, { timestamps: true });

const TripModel = mongoose.model('Trip', tripSchema);
module.exports = TripModel;