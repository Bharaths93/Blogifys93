const express = require("express");
const app = express();
const { getAllPosts, getPostById } = require("./controllers/posts.controller");

// Routes
app.get("/api/v1/posts", getAllPosts);
app.get("/api/v1/posts/:id", getPostById);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});