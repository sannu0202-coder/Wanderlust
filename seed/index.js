const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const mongo_url = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(mongo_url);
    console.log("MongoDB Connected for Seeding");

    const user = await User.findOne(); // get any user to assign as owner

    if (!user) {
        console.log("No users found. Please signup first!");
        process.exit(1);
    }

    await Listing.deleteMany({});
    console.log("Old listings removed.");

    const sampleListings = [
        {
            title: "Ganges View Stay",
            description: "Beautiful stay near river Ganges",
            price: 2500,
            country: "India",
            location: "Varanasi",
            image: { url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" },
            owner: user._id
        },
        {
            title: "Sunrise Cottage",
            description: "Watch the sunrise every morning!",
            price: 3000,
            country: "India",
            location: "Varanasi",
            image: { url: "https://images.unsplash.com/photo-1590490360188-35926c57c77f" },
            owner: user._id
        }
    ];

    await Listing.insertMany(sampleListings);
    console.log("Sample listings added successfully.");

    process.exit();
}

main();
