const Post = require("../models/Post");
const logActivity = require("../utils/logActivity");

// CREATE POST
exports.createPost = async (req, res) => {
  try {
    const post = new Post({
      title: req.body.title,
      content: req.body.content,
      tags: req.body.tags,
      author: req.user.id,
      imageUrl: req.body.imageUrl || null,
    });

    const saved = await post.save();

    // 🔥 Log activity
    logActivity(
      "post",
      `Post created: "${saved.title}"`,
      req.user.id,
      { postId: saved._id }
    );

    res.json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
};

// GET ALL POSTS
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "name email role")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
};

// GET SINGLE POST — RETURNS LIKERS + COMMENTERS
exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("author", "name email role")
      .populate("likes", "name email")
      .populate("comments.user", "name email");

    if (!post) return res.status(404).json({ msg: "Post not found" });

    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
};

// UPDATE POST
exports.updatePost = async (req, res) => {
  try {
    const postId = req.params.id;

    const updatedPost = await Post.findByIdAndUpdate(
      postId,
      {
        title: req.body.title,
        content: req.body.content,
        tags: req.body.tags || [],
      },
      { new: true }
    );

    if (!updatedPost)
      return res.status(404).json({ msg: "Post not found" });

    // 🔥 Log activity
    logActivity(
      "post",
      `Post updated: "${updatedPost.title}"`,
      req.user.id,
      { postId: updatedPost._id }
    );

    res.json(updatedPost);
  } catch (err) {
    console.error("Update Post Error:", err);
    res.status(500).json({ msg: "Server Error" });
  }
};

// DELETE COMMENT
exports.deleteComment = async (req, res) => {
  try {
    const { postId, commentId } = req.params;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ msg: "Post not found" });

    const comment = post.comments.id(commentId);
    if (!comment) return res.status(404).json({ msg: "Comment not found" });

    // SECURITY: Only comment owner OR admin OR post owner can delete
    if (
      comment.user.toString() !== req.user.id &&
      req.user.role !== "admin" &&
      post.author.toString() !== req.user.id
    ) {
      return res.status(403).json({ msg: "Not authorized to delete this comment" });
    }

    comment.deleteOne();
    await post.save();

    // 🔥 Log activity
    logActivity(
      "comment",
      `Comment deleted on post "${post.title}"`,
      req.user.id,
      { postId, commentId }
    );

    const updatedPost = await Post.findById(postId)
      .populate("author", "name email")
      .populate("likes", "name email")
      .populate("comments.user", "name email");

    res.json(updatedPost);
  } catch (err) {
    console.error("Delete Comment Error:", err);
    res.status(500).json({ msg: "Server Error" });
  }
};

// DELETE POST
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ msg: "Post not found" });

    if (post.author.toString() !== req.user.id && req.user.role !== "admin")
      return res.status(403).json({ msg: "Not authorized" });

    await post.deleteOne();

    // 🔥 Log activity
    logActivity(
      "post",
      `Post deleted: "${post.title}"`,
      req.user.id,
      { postId: post._id }
    );

    res.json({ msg: "Post deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
};

// LIKE / UNLIKE POST — RETURNS POPULATED LIST
exports.toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ msg: "Post not found" });

    const userId = req.user.id;

    // 🔥 FIX: clean out null values from likes
    post.likes = post.likes.filter(id => id != null);

    // Check if user already liked
    const alreadyLiked = post.likes.some(id => id.toString() === userId);

    if (alreadyLiked) {
      post.likes = post.likes.filter(id => id.toString() !== userId);
    } else {
      post.likes.push(userId);
    }

    await post.save();

    // Return populated post
    const updated = await Post.findById(req.params.id)
      .populate("likes", "name email")
      .populate("author", "name email")
      .populate("comments.user", "name email");

    res.json(updated);

  } catch (err) {
    console.error("Toggle Like Error:", err);
    res.status(500).json({ msg: "Server Error" });
  }
};


// ADD COMMENT — RETURNS POPULATED POST
exports.addComment = async (req, res) => {
  try {
    let post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ msg: "Post not found" });

    const newComment = {
      user: req.user.id,
      content: req.body.content,
    };

    post.comments.push(newComment);
    await post.save();

    const addedComment = post.comments[post.comments.length - 1];

    // 🔥 Log activity
    logActivity(
      "comment",
      `Comment added on post "${post.title}"`,
      req.user.id,
      { postId: post._id, commentId: addedComment?._id }
    );

    post = await Post.findById(req.params.id)
      .populate("author", "name email")
      .populate("likes", "name email")
      .populate("comments.user", "name email");

    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
};
