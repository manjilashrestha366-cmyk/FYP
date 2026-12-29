const mongoose = require("mongoose");

const farmerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true },
    language: { type: String, enum: ["en", "ne"], default: "en" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Farmer", farmerSchema);