const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  amount: { type: Number, required: true }
}, { timestamps: true });

module.exports= mongoose.model('Donation', donationSchema);