// middleware/validateNote.js
module.exports = (req, res, next) => {
  const { title, content } = req.body;
  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: { message: "Title is required" } });
  }
  if (!content || typeof content !== "string" || !content.trim()) {
    return res.status(400).json({ error: { message: "Content is required" } });
  }
  next();
};
