// src/controllers/posts.controller.js

const posts = [
  { id: 1, title: "Post One", content: "This is post one" },
  { id: 2, title: "Post Two", content: "This is post two" },
];

// REFACTORED: Now uses status 200 and standard JSON envelope
const getAllPosts = async (req, res) => {
  res.status(200).json({
    success: true,
    data: posts,
  });
};

// REFACTORED: Now uses status 200 and standard JSON envelope
const getPostById = async (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({
      success: false,
      message: "Post not found",
    });
  }

  res.status(200).json({
    success: true,
    data: post,
  });
};

module.exports = { getAllPosts, getPostById };