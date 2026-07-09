const mongoose = require('mongoose');
const initData = require('./data.js');
const Listing = require('../models/listing.js');

const MONGO_URL = "mongodb://localhost:27017/homigo";

main()
.then(() => {
  console.log("MongoDB connection established");
})
.catch((err) => {
  console.error("MongoDB connection error:", err);
});


async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("Connected to MongoDB");
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data.forEach(listing => {
        listing.owner = "6a47c31cd3a740577f0f11c5"; // Replace with the actual user ID
    });
    await Listing.insertMany(initData.data);
    console.log("Database initialized with sample data");
};

initDB();