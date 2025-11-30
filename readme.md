Este proyecto consiste en el desarrollo de una aplicación web que permite realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre una base de datos MongoDB.
Objetivos Cumplidos:
•	Diseño de Esquema: Se diseñó un esquema que incluye campos de título, descripción, prioridad, tags y fechas.
•	Implementación de API: Se implementó una API REST mínima usando Node.js/Express.
•	Construcción de Interfaz: Se desarrolló una interfaz web (HTML/CSS/JavaScript) que consume y permite interactuar con el API.
•	Validaciones: Se aplicaron validaciones básicas de entrada, incluyendo el título obligatorio.
•	Documentación: Se documentó el proyecto con instrucciones de instalación y pruebas.
El proyecto será una "Aplicación de Gestión de Tareas Personalizadas".
•	Justificación: Este esquema es realista porque simula las funcionalidades esenciales de cualquier app de gestión de tareas (nombre, estado, prioridad, categorización, fecha límite). El uso de MongoDB es adecuado ya que las tareas no requieren un esquema relacional estricto; permite flexibilidad para campos opcionales como description y dueDate, y es eficiente para las operaciones CRUD requeridas.



Guía Paso a Paso del Desarrollo (Workflow)
El proyecto se llevó a cabo siguiendo el plan de desarrollo propuesto.
-	Preparar el entorno: Se verificó la instalación de Node.js y npm.
-	Inicializar el proyecto Node: Se creó la carpeta todo-app-mongo y se inicializó con npm init -y.
-	Instalar dependencias: Se instalaron las librerías principales (express, mongoose, cors, dotenv) y nodemon como dependencia de desarrollo.
-	Configurar Variables de Entorno: Se crearon los archivos .env y .env.example para PORT=5000 y MONGO_URI.


Se estableció la siguiente estructura de carpetas: controllers/, models/, public/, y routes/. La conexión a la base de datos MongoDB Atlas se configuró en “server.js”.
1.	Modelo: Se definió el esquema de Mongoose en models/Todo.js con los campos title (obligatorio), description, completed, priority, dueDate, tags y timestamps.
2.	Definición de Endpoints: Se implementaron las 5 rutas CRUD en routes/todoRoutes.js y la lógica de negocio en controllers/todoController.js.
3.	Se creó la interfaz en public/index.html, style.css y script.js para consumir la API. El diseño final utiliza Flexbox y CSS Grid para simular una interfaz organizada por columnas similar a Microsoft To Do.


El frontend debe ser una interfaz sencilla que consuma la API para realizar las operaciones CRUD.

Estructura de la Interfaz
Se creo un único archivo index.html con los siguientes elementos clave:
•	Tabla/Lista de Tareas: Para mostrar la lista completa de tareas.
•	Formulario de Creación: Para agregar nuevas tareas (usando el método POST).
•	Botones de Edición y Eliminación: En cada elemento de la lista para ejecutar PUT y DELETE.
•	Filtros (Opcional pero recomendado): Pequeños formularios o botones para filtrar la lista (usando GET /todos con query parameters como completed=true).
B. Lógica JavaScript
En un archivo script.js (o en tags de script en index.html), usa la API fetch() para comunicarte con tu backend (e.g., http://localhost:3000/todos).
•	Listar: Al cargar la página, hacer un GET /todos y renderizar la lista.
•	Crear: Al enviar el formulario, hacer un POST /todos y recargar la lista.
•	Actualizar: Un botón de "Editar" podría mostrar un formulario pre-llenado que, al enviarse, hace un PUT /todos/:id.
•	Eliminar: Un botón de "Eliminar" que hace un DELETE /todos/:id y recarga la lista.

Pruebas de Funcionamiento
•	Conexión DB: Verificada y exitosa al iniciar el servidor.
•	Población DB: La colección todos fue poblada con al menos 5 documentos de ejemplo visibles en MongoDB Atlas.
•	Filtros: Se verificó el consumo de filtros desde el sidebar (Importante, Pendientes, Completadas).

