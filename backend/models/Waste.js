const mongoose = require("mongoose");

const WasteSchema = new mongoose.Schema({
  type: { type: String, required: true },
  quantity: { type: Number, required: true },
  location: { type: String, required: true }
});

module.exports = mongoose.model("Waste", WasteSchema);