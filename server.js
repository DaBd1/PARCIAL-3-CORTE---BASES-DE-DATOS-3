// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // Para permitir peticiones desde el frontend

const todoRoutes = require('./routes/todoRoutes'); // Importamos las rutas

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Middlewares
app.use(cors()); // Permite que el frontend (puerto diferente) acceda al API
app.use(express.json()); // Permite parsear el body de las peticiones como JSON
app.use(express.static('public')); // Sirve los archivos estáticos (index.html, script.js)

// Rutas de la API
app.use('/todos', todoRoutes); 

// ----------------------------------------------------
// Conexión a MongoDB
// ----------------------------------------------------
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('✅ Conexión exitosa a MongoDB.');
        app.listen(PORT, () => {
            console.log(`🚀 Servidor Express escuchando en http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('❌ Error de conexión a MongoDB:', error.message);
        process.exit(1); // Sale del proceso si la conexión falla
    });