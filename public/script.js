// public/script.js
const API_URL = 'http://localhost:5000/todos'; // Ajusta el puerto si es necesario

// Función para listar todas las tareas (GET)
async function fetchTodos() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Error al listar tareas');
        
        const todos = await response.json();
        renderTodos(todos);
    } catch (error) {
        console.error('Fetch Error:', error);
        document.getElementById('todos-list').innerHTML = `<p style="color:red;">Error al cargar: ${error.message}</p>`;
    }
}

// Función para renderizar la lista de tareas en el HTML
function renderTodos(todos) {
    const listContainer = document.getElementById('todos-list');
    listContainer.innerHTML = ''; // Limpiar lista anterior

    if (todos.length === 0) {
        listContainer.innerHTML = '<p>No hay tareas. ¡Añade una!</p>';
        return;
    }

    todos.forEach(todo => {
        const todoElement = document.createElement('div');
        todoElement.className = `todo-item ${todo.completed ? 'completed' : 'pending'}`;
        
        // Formato simple para la fecha de creación
        const createdDate = new Date(todo.createdAt).toLocaleDateString();

        todoElement.innerHTML = `
    <div class="todo-grid">
        <div class="col-title">
            <h3>${todo.title}</h3>
            <span class="priority-tag priority-${todo.priority}">${todo.priority.toUpperCase()}</span>
        </div>

        <div class="col-description">
            <p>${todo.description || 'Sin descripción.'}</p>
        </div>

        <div class="col-meta">
            <p class="meta-item">Tags: <em>${todo.tags.join(', ')}</em></p>
            <p class="meta-item">Creado: <small>${createdDate}</small></p>
            ${todo.dueDate ? `<p class="meta-item">Vencimiento: ${new Date(todo.dueDate).toLocaleDateString()}</p>` : ''}
        </div>

        <div class="actions col-actions">
            <button class="action-btn toggle-btn" onclick="toggleCompleted('${todo._id}', ${todo.completed})">
                ${todo.completed ? '✅ Marcar Pendiente' : '⭕ Marcar Completada'}
            </button>
            <button class="action-btn delete-btn" onclick="deleteTodo('${todo._id}')">🗑️ Eliminar</button>
        </div>
    </div>
`;
listContainer.appendChild(todoElement);
    });
}

// Función para crear una tarea (POST)
document.getElementById('todo-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const priority = document.getElementById('priority').value;
    const tagsInput = document.getElementById('tags').value;
    const dueDate = document.getElementById('dueDate').value;

    const newTodo = {
        title,
        description,
        priority,
        tags: tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0),
        dueDate: dueDate || undefined // Evita enviar string vacío si no se selecciona fecha
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTodo)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Error al crear la tarea');
        }

        // Limpia el formulario y recarga la lista
        document.getElementById('todo-form').reset();
        fetchTodos();
    } catch (error) {
        alert('Error al crear: ' + error.message);
    }
});

// Función para cambiar el estado (PUT)
async function toggleCompleted(id, currentState) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ completed: !currentState }) // Invertir el estado
        });

        if (!response.ok) throw new Error('Error al actualizar');
        
        fetchTodos(); // Recargar la lista
    } catch (error) {
        alert('Error al actualizar: ' + error.message);
    }
}

// Función para eliminar una tarea (DELETE)
async function deleteTodo(id) {
    if (!confirm('¿Estás seguro de que quieres eliminar esta tarea?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Error al eliminar');

        fetchTodos(); // Recargar la lista
    } catch (error) {
        alert('Error al eliminar: ' + error.message);
    }
}

// Iniciar la aplicación: Cargar tareas al inicio
document.addEventListener('DOMContentLoaded', fetchTodos);