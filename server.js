const express = require("express");
const path = require("path");

const notesRouter = require("./routes/notes");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// Built-in middleware
app.use(express.json());

// Custom logger middleware
app.use(logger);

// API routes
app.use("/api/notes", notesRouter);

// Serve React frontend build
app.use(express.static(path.join(__dirname, "build")));

// ✅ Catch-all using regex (works with latest express/path-to-regexp)
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

// Centralized error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Notes API running on http://localhost:${PORT}`);
});
