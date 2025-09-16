// routes/notes.js
const express = require("express");
const router = express.Router();

const {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} = require("../controllers/notesController");

const validateNote = require("../middleware/validateNote");

// GET /api/notes
router.get("/", getAllNotes);

// GET /api/notes/:id
router.get("/:id", getNoteById);

// POST /api/notes  (validate request body)
router.post("/", validateNote, createNote);

// PUT /api/notes/:id  (validate request body)
router.put("/:id", validateNote, updateNote);

// DELETE /api/notes/:id
router.delete("/:id", deleteNote);

module.exports = router;
