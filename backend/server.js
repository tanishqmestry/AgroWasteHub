const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/AgroWasteDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ Connection Error:", err));

// Models
const User = require("./models/User");
const Waste = require("./models/Waste");

// Register User
app.post("/register", async (req, res) => {
  try {
    const { name, email, role } = req.body;
    const user = new User({ name, email, role });
    await user.save();
    res.json({ message: "User registered successfully!" });
  } catch (err) {
    console.error("Error saving user:", err);
    res.status(500).json({ error: "Registration failed", details: err });
  }
});

// Add Waste Data
app.post("/waste", async (req, res) => {
  try {
    const { type, quantity, location } = req.body;

    // Debug log
    console.log("Received waste data:", req.body);

    const waste = new Waste({ type, quantity, location });
    await waste.save();
    res.json({ message: "Waste data submitted successfully!" });
  } catch (err) {
    console.error("Error saving waste:", err);
    res.status(500).json({ error: "Data entry failed", details: err });
  }
});

// Get Waste Data
app.get("/waste", async (req, res) => {
  try {
    const data = await Waste.find();
    res.json(data);
  } catch (err) {
    console.error("Error fetching waste data:", err);
    res.status(500).json({ error: "Failed to fetch waste data", details: err });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));