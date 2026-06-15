const express = require('express');
const router = express.Router();

const {
    getAllNotes,
    getNoteById,
    deleteNote,
    togglePin,
    updateNote,
    createNote
} = require('../controllers/notes.controller.js');

const validate = require('../middleware/validate.js')
const { createNoteSchema, updateNoteSchema } = require('../validations/notes.validation.js')

router.get('/', getAllNotes);

router.get('/:id', getNoteById);

router.post('/', validate(createNoteSchema), createNote);

// More specific route first (optional but readable)
router.patch('/:id/pin', togglePin);

router.patch('/:id', validate(updateNoteSchema), updateNote);

router.delete('/:id', deleteNote);

module.exports = router;