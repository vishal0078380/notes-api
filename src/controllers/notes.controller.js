const notesService = require("../services/notes.service.js");

const getAllNotes = async (req, res, next) => {
  try {
    let { tag, pinned, search } = req.query;
    const note = await notesService.getAll({
      tag,
      pinned,
      search,
    });

    return res.status(200).json({ success: true, data: note });
  } catch (err) {
    next(err);
  }
};

const getNoteById = async (req, res, next) => {
  try {
    let id = req.params.id;
    const note = await notesService.getById(id);

    return res.status(200).json({ success: true, data: note });
  } catch (err) {
    next(err);
  }
};

const createNote = async (req, res, next) => {
  try {
    const newNote = await notesService.create(req.body);
    return res.status(201).json({
      success: true,
      data: newNote,
    });
  } catch (err) {
    next(err);
  }
};

const updateNote = async (req, res, next) => {
  try {
    let id = req.params.id;
    const data = req.body;
    let updation = await notesService.updateById(id, data);

    res.status(200).json({ success: true, data: updation });
  } catch (err) {
    next(err);
  }
};

const deleteNote = async (req, res, next) => {
  try {
    let id = req.params.id;
    let deletion = await notesService.deleteById(id);

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

const togglePin = async (req, res, next) => {
  try {
    let id = req.params.id;

    const updated = await notesService.togglePin(id);
    res.status(200).json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllNotes,
  getNoteById,
  deleteNote,
  togglePin,
  updateNote,
  createNote,
};
