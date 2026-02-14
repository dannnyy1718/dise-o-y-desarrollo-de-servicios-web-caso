// Importamos mongoose
const mongoose = require('mongoose');

// Creamos el esquema del usuario
const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  }
});

// Exportamos el modelo
module.exports = mongoose.model('User', UserSchema);
