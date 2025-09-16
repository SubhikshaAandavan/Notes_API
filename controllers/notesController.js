// controllers/notesController.js
let notes = require("../data/notesData"); // reference to in-memory array

// GET all notes
const getAllNotes = (req, res) => {
  res.json(notes);
};

// GET note by id
const getNoteById = (req, res, next) => {
  const id = Number(req.params.id);
  const note = notes.find((n) => n.id === id);
  if (!note) {
    return next({ status: 404, message: "Note not found" });
  }
  res.json(note);
};

// CREATE new note

// CREATE new note
const createNote = (req, res, next) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required" });
    }

    // id using timestamp
    const newNote = { 
      id: Date.now(), 
      title, 
      content, 
      createdAt: new Date().toISOString() 
    };

    // add to front so newest shows first
    notes.unshift(newNote);

    res.status(201).json(newNote);
  } catch (err) {
    next(err);
  }
};


// UPDATE existing note
const updateNote = (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const note = notes.find((n) => n.id === id);
    if (!note) {
      return next({ status: 404, message: "Note not found" });
    }
    const { title, content } = req.body;
    // Replace fields
    note.title = title;
    note.content = content;
    note.createdAt = new Date().toISOString(); // update timestamp
    res.json(note);
  } catch (err) {
    next(err);
  }
};

// DELETE note
const deleteNote = (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const idx = notes.findIndex((n) => n.id === id);
    if (idx === -1) {
      return next({ status: 404, message: "Note not found" });
    }
    const deleted = notes.splice(idx, 1)[0];
    res.json({ message: "Note deleted", note: deleted });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};
