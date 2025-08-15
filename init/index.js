const express = require("express");
const app = express();
const port = 8080;
const mongoose = require("mongoose");
const Listing = require('../models/listing.js');
const mongo_url = "mongodb://127.0.0.1:27017/wanderlust";
const initData = require('../init/data.js');

// Database connection
async function main() {
  await mongoose.connect(mongo_url);
  console.log("Connected to DB");
}
main().catch((err) => console.log(err));

// Route to fetch listings
app.get("/listings", async (req, res) => {
  try {
    console.log("Fetching listings...");
    const listings = await Listing.find();
    res.json(listings);
  } catch (err) {
    console.error("Error fetching listings:", err);
    res.status(500).send("Error fetching listings");
  }
});

// Seed database (run only once, then comment out)
const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({...obj, 
    owner: "68679081e1a2a8f7d0ddcfa4",
  }));
  await Listing.insertMany(initData.data);
  console.log("Database initialized with sample data");
};
initDB();

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
