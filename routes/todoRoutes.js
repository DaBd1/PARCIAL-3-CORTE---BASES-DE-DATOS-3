// routes/todoRoutes.js
const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoController');

// Rutas CRUD /todos
router.route('/')
    .get(todoController.getTodos)    // GET /todos (listar con filtros)
    .post(todoController.createTodo); // POST /todos (crear)

router.route('/:id')
    .get(todoController.getTodoById) // GET /todos/:id (obtener)
    .put(todoController.updateTodo)  // PUT /todos/:id (actualizar)
    .delete(todoController.deleteTodo); // DELETE /todos/:id (eliminar)

module.exports = router;