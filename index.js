const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config(); // Carga las variables del archivo .env

const app = express();
app.use(express.json()); // Permite que nuestro servidor entienda formato JSON (datos)

// 1. CONEXIÓN A LA NUBE (MongoDB)
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('¡Conectado exitosamente a MongoDB en la nube! ☁️'))
    .catch(err => console.error('Error de conexión:', err));

// 2. MODELO DE DATOS (¿Qué vamos a guardar?)
// Imagina que guardaremos "Tareas"
const TareaSchema = new mongoose.Schema({
    titulo: String,
    completada: Boolean
});
const Tarea = mongoose.model('Tarea', TareaSchema);

// 3. LAS RUTAS DEL CRUD

// [C] - CREAR: Guardar una nueva tarea
app.post('/tareas', async (req, res) => {
    try {
        const nuevaTarea = new Tarea(req.body);
        await nuevaTarea.save();
        res.status(201).json(nuevaTarea);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// [R] - LEER: Obtener todas las tareas de la nube
app.get('/tareas', async (req, res) => {
    try {
        const tareas = await Tarea.find();
        res.json(tareas);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// [U] - ACTUALIZAR: Modificar una tarea por su ID
app.put('/tareas/:id', async (req, res) => {
    try {
        const tareaActualizada = await Tarea.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(tareaActualizada);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// [D] - ELIMINAR: Borrar una tarea de la nube
app.delete('/tareas/:id', async (req, res) => {
    try {
        await Tarea.findByIdAndDelete(req.params.id);
        res.json({ mensaje: 'Tarea eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// 4. ENCENDER EL SERVIDOR
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});