// controllers/todoController.js
const Todo = require('../models/Todo');
const mongoose = require('mongoose');

// Helper para validar si un ID de Mongo es válido (Opcional, pero bueno)
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// GET /todos - Listar todos con filtros
exports.getTodos = async (req, res) => {
    try {
        const filter = {};
        
        // Manejo de filtros opcionales (completed, tag, priority)
        if (req.query.completed !== undefined) {
            filter.completed = req.query.completed === 'true';
        }
        if (req.query.tag) {
            filter.tags = req.query.tag; // Busca la etiqueta exacta
        }
        if (req.query.priority) {
            filter.priority = req.query.priority;
        }

        const todos = await Todo.find(filter).sort({ createdAt: -1 });
        res.status(200).json(todos);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener tareas', error: error.message });
    }
};

// GET /todos/:id - Obtener uno por ID
exports.getTodoById = async (req, res) => {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
        return res.status(400).json({ message: 'Formato de ID inválido.' });
    }

    try {
        const todo = await Todo.findById(id);

        if (!todo) {
            return res.status(404).json({ message: 'Tarea no encontrada.' });
        }
        res.status(200).json(todo);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener la tarea', error: error.message });
    }
};

// POST /todos - Crear un nuevo todo
exports.createTodo = async (req, res) => {
    // Validación de título obligatorio
    if (!req.body.title || req.body.title.trim() === '') {
        return res.status(400).json({ message: 'El título es un campo obligatorio.' });
    }

    try {
        // Mongoose validará el resto de los campos según el schema
        const newTodo = new Todo(req.body);
        await newTodo.save();
        res.status(201).json(newTodo); // 201 Created
    } catch (error) {
        // Maneja errores de validación de Mongoose
        res.status(400).json({ message: 'Error de validación al crear tarea.', error: error.message });
    }
};

// PUT /todos/:id - Actualizar un todo
exports.updateTodo = async (req, res) => {
    const { id } = req.params;
    
    if (!isValidObjectId(id)) {
        return res.status(400).json({ message: 'Formato de ID inválido.' });
    }

    // Validación: No permitir modificar el ID (aunque Mongoose lo ignora por defecto)
    if (req.body._id) {
        delete req.body._id; 
    }

    try {
        // { new: true } retorna el documento actualizado
        // { runValidators: true } corre las validaciones del Schema en el update
        const updatedTodo = await Todo.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });

        if (!updatedTodo) {
            return res.status(404).json({ message: 'Tarea no encontrada para actualizar.' });
        }
        res.status(200).json(updatedTodo);
    } catch (error) {
        res.status(400).json({ message: 'Error al actualizar tarea.', error: error.message });
    }
};

// DELETE /todos/:id - Eliminar un todo
exports.deleteTodo = async (req, res) => {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
        return res.status(400).json({ message: 'Formato de ID inválido.' });
    }

    try {
        const deletedTodo = await Todo.findByIdAndDelete(id);

        if (!deletedTodo) {
            return res.status(404).json({ message: 'Tarea no encontrada para eliminar.' });
        }
        // 204 No Content es común para DELETE, pero 200 con mensaje también es válido
        res.status(200).json({ message: 'Tarea eliminada exitosamente.', deletedTodo });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar tarea', error: error.message });
    }
};