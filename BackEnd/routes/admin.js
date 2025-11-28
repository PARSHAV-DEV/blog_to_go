const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Post = require("../models/Post");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

// ===========================
// GET ALL USERS
// ===========================
router.get("/users", auth, admin, async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ===========================
// GET ALL POSTS
// ===========================
router.get("/posts", auth, admin, async (req, res) => {
  try {
    const posts = await Post.find().populate("author", "name email");
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ===========================
// DELETE USER
// ===========================
router.delete("/users/:id", auth, admin, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);

    res.json({ msg: "User deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ===========================
// DELETE POST
// ===========================
router.delete("/posts/:id", auth, admin, async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ msg: "Post deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ===========================
// BAN USER
// ===========================
router.put("/ban/:id", auth, admin, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { isBanned: true });
    res.json({ msg: "User banned" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ===========================
// UNBAN USER
// ===========================
router.put("/unban/:id", auth, admin, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { isBanned: false });
    res.json({ msg: "User unbanned" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ===========================
// PROMOTE USER TO ADMIN
// ===========================
router.put("/promote/:id", auth, admin, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { role: "admin" });
    res.json({ msg: "User promoted to admin" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ===========================
// DEMOTE USER TO NORMAL
// ===========================
router.put("/demote/:id", auth, admin, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { role: "user" });
    res.json({ msg: "Admin demoted to user" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ===========================
// GET ACTIVITY (EXAMPLE DATA FOR NOW)
// You can enhance this later
// ===========================
router.get("/activity", auth, admin, async (req, res) => {
  try {
    const activity = [
      { type: "user", message: "New user registered", date: new Date() },
      { type: "post", message: "A post was created", date: new Date() },
    ];
    res.json(activity);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
