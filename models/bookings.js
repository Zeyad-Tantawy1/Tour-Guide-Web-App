const mongoose = require("mongoose");

// A trip booking sent by the booking form (pages/main/views-index.ejs)
const bookingSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  date: { type: Date, required: true },
  guests: { type: Number, required: true, min: 1 },
  createdAt: { type: Date, default: Date.now },
});

const Booking = mongoose.model("booking", bookingSchema);
module.exports = { Booking };
