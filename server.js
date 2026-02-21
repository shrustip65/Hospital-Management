require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Hospital = require('./models/hospital');  // Make sure hospital model exists

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch(err => console.error("MongoDB connection error:", err));

// =====================
// CREATE Hospital
// =====================
app.post('/hospitals', async (req, res) => {
  try {
    const hospital = new Hospital(req.body);
    await hospital.save();
    res.status(201).json({ message: "Hospital Added Successfully", hospital });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create hospital" });
  }
});

// =====================
// READ Hospitals
// =====================
app.get('/hospitals', async (req, res) => {
  try {
    const hospitals = await Hospital.find().sort({ createdAt: -1 });
    res.json(hospitals);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch hospitals" });
  }
});

// =====================
// UPDATE Hospital
// =====================
app.put('/hospitals/:id', async (req, res) => {
  try {
    const hospital = await Hospital.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!hospital) return res.status(404).json({ error: "Hospital not found" });
    res.json({ message: "Hospital Updated Successfully", hospital });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update hospital" });
  }
});

// =====================
// DELETE Hospital
// =====================
app.delete('/hospitals/:id', async (req, res) => {
  try {
    const hospital = await Hospital.findByIdAndDelete(req.params.id);
    if (!hospital) return res.status(404).json({ error: "Hospital not found" });
    res.json({ message: "Hospital Deleted Successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete hospital" });
  }
});

// =====================
// START SERVER
// =====================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));