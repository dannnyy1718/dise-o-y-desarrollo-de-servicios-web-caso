const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');

const app = express();

// Middleware para JSON
app.use(express.json());
app.use('/api/auth', authRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('API de Registro e Inicio de Sesión funcionando');
});

// Conexión a MongoDB
mongoose.connect('mongodb+srv://admin:kaleth1108@cluster0.nhp3c34.mongodb.net/miBaseDatos?retryWrites=true&w=majority')
  .then(() => console.log('Conectado a la base de datos'))
  .catch((error) => console.error('Error de conexión:', error));

// Puerto
const PORT = process.env.PORT || 10000;

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor activo en el puerto ${PORT}`);
});
