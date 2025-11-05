import Note from "../models/Note.js";

export async function getAllNotes(req, res) {
    //  res.status(200).send("You have ___ notes.");
    try {
        const notes = await Note.find().sort({createdAt: -1});
        res.status(200).json(notes)
    } catch (error) {
        console.log("Error in getAllNotes controller", error)
        res.status(500).json({ message: "Internal Server Error" });
    }

}

export async function getNoteById(req, res) {
    //  res.status(200).send("You have ___ notes.");
    try {
        const foundNote = await Note.findById(req.params.id);
        if (!foundNote) return res.status(404).json("Note not found");
        res.status(200).json(foundNote);
    } catch (error) {
        console.log("Error in getAllNotes controller", error)
        res.status(500).json({ message: "Internal Server Error" });
    }

}

export async function createNote(req, res) {
    // res.status(201).json({message: "You created a note successfully!"});

    try {
        const { title, content } = req.body
        const newNote = new Note({ title, content })
        const savedNote = await newNote.save()
        res.status(201).json(savedNote)
    } catch (error) {

        console.log("Error in createNote controller", error)
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function updateNote(req, res) {
    // res.status(200).json({message: "You updated this note successfully!"});
    try {
        const { title, content } = req.body
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, { title, content }, { new: true, });
        if (!updatedNote) return res.status(404).json("Note not found");
        res.status(200).json(updatedNote);
    } catch (error) {
        console.log("Error in updateNote controller", error)
        res.status(500).json({ message: "Internal Server Error" });
        
    }
}

export async function deleteNote(req, res) {
    // res.status(200).json({ message: "You deleted this note successfully!" });
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if (!deletedNote) return res.status(404).json("Note not found");
        res.status(200).json("Note deleted Successfully");
    } catch (error) {
        console.log("Error in deleteNote controller", error)
        res.status(500).json({ message: "Internal Server Error" });
    }
}