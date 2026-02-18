// STARTING STATE: "Bad" API responses
const posts = [
  { id: 1, title: "Learning Git", content: "Git is essential for developers." },
  { id: 2, title: "Express Basics", content: "Express makes Node.js easy." },
];

const getAllPosts = async (req, res) => {
  // TODO: Refactor this to use standard JSON envelope
  res.send(posts);
};

const getPostById = async (req, res) => {
  const post = posts.find((p) => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).send("Post not found");

  // TODO: Refactor this to use standard JSON envelope
  res.send(post);
};

module.exports = { getAllPosts, getPostById };