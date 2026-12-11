const express = require("express");
const User = require("../models/User");

const router = express.Router();

// add a new user
router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body || {};
    const user = await User.create({ name, email });
    res.status(201).json(user);
  } catch (error) {
    // 11000 means this email is already saved
    if (error.code === 11000) {
      return res.status(400).json({ message: "This email already exists" });
    }
    res.status(400).json({ message: error.message });
  }
});

// get all users (used for the dropdown in the post form)
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
