const express = require("express");
const Post = require("../models/Post");
const User = require("../models/User");

const router = express.Router();

// add a new post for a user
router.post("/", async (req, res) => {
  try {
    const { title, content, user } = req.body || {};

    // check that the user is really there
    const foundUser = await User.findById(user);
    if (!foundUser) {
      return res.status(400).json({ message: "Please select a valid user" });
    }

    const post = await Post.create({ title, content, user });
    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// get all posts with user information
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().populate("user", "name email");
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
