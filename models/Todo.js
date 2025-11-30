// models/Todo.js
const mongoose = require('mongoose');

const TodoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'El título es obligatorio.'],
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    completed: {
        type: Boolean,
        default: false,
    },
    priority: {
        type: String, // Bajo, Medio, Alto
        enum: ['low', 'medium', 'high'],
        default: 'low',
    },
    dueDate: {
        type: Date,
    },
    tags: [String] // Array de strings para categorizar
}, {
    timestamps: true // Para createdAty updatedAt
});

module.exports = mongoose.model('Todo', TodoSchema);