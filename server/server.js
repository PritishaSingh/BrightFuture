const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Volunteer = require("./models/Volunteer");
const Contact = require("./models/Contact");
const Donation = require("./models/Donation");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.log(err));

// Volunteer Routes
app.post("/api/volunteers", async (req, res) => {
  try {
    const volunteer = new Volunteer(req.body);
    await volunteer.save();

    res.status(201).json({
      success: true,
      data: volunteer
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
});

// Contact Routes
app.post("/api/contacts", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();

    res.status(201).json({
      success: true,
      data: contact
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
});

// Donation Routes
app.post("/api/donations", async (req, res) => {
  try {
    const donation = new Donation(req.body);
    await donation.save();

    res.status(201).json({
      success: true,
      data: donation
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});