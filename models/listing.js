const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Review = require("./review");

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    image: {
        filename: {
            type: String,
            default: "listingimage"
        },
        url: {
            type: String,
            required: true,
            default: "https://via.placeholder.com/150",
       }
        
    },
    price: {
        type: Number,
        
    },
    location: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true
    },
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        }
    ],
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    geometry: {
    type: {
        type: String,
        enum: ["Point"],
        default: "Point",
    },
    coordinates: {
        type: [Number],
        default: [0, 0], // [longitude, latitude]
    },
},
});

listingSchema.post("findOneAndDelete", async (listing) => {
 if(listing) {
    await Review.deleteMany({_id: { $in: listing.reviews}
    });
 }
    
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;