// ========== IMPORTS ==========
require('dotenv').config();
const express = require('express');
const notesRoutes = require('./routes/notes.routes.js');
const errorHandler = require('./middleware/errorHandler');
const AppError = require('./utils/AppError');

// ========== CONFIG ==========
const app = express();
const PORT = process.env.PORT || 3000;

// ========== MIDDLEWARE ==========
app.use(express.json());
app.use('/api/notes', notesRoutes);

// ========== 404 HANDLER ==========
app.use((req, res, next) => {
    next(new AppError('Route not found', 404));
});

// ========== ERROR HANDLER ==========
app.use(errorHandler);

// ========== SERVER ==========
app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});