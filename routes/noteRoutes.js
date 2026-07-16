import express from "express";
import Note from "../model/noteModel.js";
const router = express.Router();


// Obtener todas las notas
router.get("/", async (req, res) => {
    try {
        const notes = await Note.find();
        res.status(200).json(notes)
        console.log("obteniendo las notas");
    } catch (error) {
        console.error(error);
    }
});

// Obtener una nota por su ID
router.get("/:id", async (req, res) => {
    try {
        const id = req.params.id
        const note = await Note.findById(id);
        console.log(note)
        if (!note) return res.status(404).json({ error: "Nota no encontrada", });
        res.status(200).json(note);
        console.log("OBTENER NOTA POR ID")
    } catch (error) {
        console.error(error);
    }
});

// Crear una nota
router.post("/", async (req, res) => {
    try {
        const { title, content } = req.body;
        const newNote = new Note({ title, content, })
        const savedNote = await newNote.save();
        res.status(201).json({ mensaje: "nota creada exitosamente", nota: savedNote})
        console.log("Nota creada");
    } catch (error) {
        console.error(error);
    }
});

// Eliminar una nota por su ID
router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id
        const deletedNote = await Note.findByIdAndDelete(id);
        if (!deletedNote) return res.status(404).json({ mensaje: "Nota no encontrada", })
        res.status(200).json(deletedNote)
        console.log("Eliminado una nota")
    } catch (error) {
        console.error(error);
    }
});

// Actualizar una nota por su ID
router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id
        const updatedNote = await Note.findByIdAndUpdate(id, req.body, { new: true })
        if (!updatedNote) return res.status(404).json({ mensaje: "Nota no encontrada",});
        res.json(updatedNote)
    } catch (error) {
        console.error(error);
    }
});
export default router;