const notes = [];

let nextId = 1;

const findAll = () => {
    return notes;
};

const findById = (id) => {
    return notes.find(note => note.id === Number(id)) || null;
};

const add = (note) => {
    note.id = nextId++;
    notes.push(note);
    return note;
};

const update = (id, updatedData) => {
    const index = notes.findIndex(note => note.id === Number(id));

    if (index === -1) return null;

    notes[index] = {
        ...notes[index],
        ...updatedData
    };

    return notes[index];
};

const remove = (id) => {
    const index = notes.findIndex(note => note.id === Number(id));

    if (index === -1) return null;

    return notes.splice(index, 1)[0];
};

module.exports = {
    findAll,
    findById,
    add,
    update,
    remove
};