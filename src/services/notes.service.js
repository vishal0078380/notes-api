// 📁 src/services/notes.service.js
/**
 * Notes Service - Business Logic Layer
 * 
 * This file contains ALL the business rules and logic.
 * It doesn't know anything about HTTP (no req/res).
 * It only talks to the data layer and returns clean data or throws errors.
 */

const { findAll, findById, add, update, remove } = require('../data/notes.data');

/**
 * Helper: Apply all filters to notes array
 * @param {Array} notes - Array of note objects
 * @param {Object} filters - Filter criteria
 * @returns {Array} Filtered notes
 */
function applyFilters(notes, filters) {
    let filteredNotes = [...notes]; // Create a copy to avoid mutating original

    // Filter 1: By tag (case-sensitive, exact match)
    if (filters.tag) {
        filteredNotes = filteredNotes.filter(note =>
            note.tags && note.tags.includes(filters.tag)
        );
    }

    // Filter 2: By pinned status (convert string "true"/"false" to boolean)
    if (filters.pinned !== undefined) {
        // Convert string to boolean
        const shouldBePinned = filters.pinned === 'true';
        filteredNotes = filteredNotes.filter(note =>
            note.pinned === shouldBePinned
        );
    }

    // Filter 3: By search term (case-insensitive, searches title + content)
    if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredNotes = filteredNotes.filter(note =>
            note.title.toLowerCase().includes(searchLower) ||
            note.content.toLowerCase().includes(searchLower)
        );
    }

    return filteredNotes;
}

/**
 * Get all notes with optional filtering
 * @param {Object} filters - { tag, pinned, search }
 * @returns {Array} Array of filtered notes
 */
function getAll(filters = {}) {
    // Get ALL notes from data layer
    const allNotes = findAll();

    // Apply filters (business logic)
    const filteredNotes = applyFilters(allNotes, filters);

    return filteredNotes;
}

/**
 * Get a single note by ID
 * @param {string|number} id - Note ID
 * @returns {Object} The note object
 * @throws {Error} 404 error if note not found
 */
function getById(id) {
    const note = findById(id);

    if (!note) {
        const error = new Error(`Note with id ${id} not found`);
        error.statusCode = 404;
        throw error;
    }

    return note;
}

/**
 * Create a new note
 * @param {Object} data - Validated note data from controller
 * @returns {Object} The created note with all fields
 */
function create(data) {
    const now = new Date().toISOString();

    const newNote = {
        ...data,
        tags: data.tags || [],
        pinned: data.pinned ?? false,
        createdAt: now,
        updatedAt: now
    };

    return add(newNote);
}
/**
 * Update an existing note by ID
 * @param {string|number} id - Note ID
 * @param {Object} data - Updated fields (partial data)
 * @returns {Object} The updated note
 * @throws {Error} 404 error if note not found
 */
function updateById(id, data) {
    // Check if note exists (throws 404 if not)
    getById(id);

    // Prepare update data with fresh timestamp
    const updateData = {
        ...data,
        updatedAt: new Date().toISOString()
    };

    // Update in data layer
    const updatedNote = update(id, updateData);

    return updatedNote;
}

/**
 * Toggle the pinned status of a note
 * @param {string|number} id - Note ID
 * @returns {Object} The updated note with toggled pinned status
 * @throws {Error} 404 error if note not found
 */
function togglePin(id) {
    // Get existing note (throws 404 if not found)
    const existingNote = getById(id);

    // Flip the pinned value
    const newPinnedValue = !existingNote.pinned;

    // Update with new pinned status and fresh timestamp
    const updateData = {
        pinned: newPinnedValue,
        updatedAt: new Date().toISOString()
    };

    const updatedNote = update(id, updateData);

    return updatedNote;
}

// Optional: Delete a note (if needed for completeness)
/**
 * Delete a note by ID
 * @param {string|number} id - Note ID
 * @returns {boolean} True if deleted
 * @throws {Error} 404 error if note not found
 */
function deleteById(id) {
    // Check if exists first
    getById(id);

    const deleted = remove(id);
    return deleted;
}

module.exports = {
    getAll,
    getById,
    create,
    updateById,
    togglePin,
    deleteById // Optional - for DELETE endpoints
};