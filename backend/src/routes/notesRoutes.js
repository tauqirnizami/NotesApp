import express from "express"
import { createNote, deleteNote, getAllNotes, getNoteById, updateNote } from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNotes);

router.get("/:id", getNoteById);

 router.post("/", createNote);

router.put("/:id", updateNote);

router.delete("/:id", deleteNote);

// app.get("/api/notes", (req, res) => {
//     res.status(200).send("You have ___abc notes.");
// });

// app.post("/api/notes", (req, res) => {
//     res.status(201).json({message: "You created a note successfully!"});
// });

// app.put("/api/notes/:id", (req, res) => {
//     res.status(200).json({message: "You updated this note successfully!"});
// });

// app.delete("/api/notes/:id", (req, res) => {
//     res.status(200).json({message: "You deleted this note successfully!"});
// });

export default router;