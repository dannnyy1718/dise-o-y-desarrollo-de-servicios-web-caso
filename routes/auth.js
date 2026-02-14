const express = require('express');
const router = express.Router();
const User = require('../models/User');

// -------------------------
// REGISTRO DE USUARIO
// -------------------------
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    const newUser = new User({
      username,
      password
    });

    await newUser.save();

    res.status(201).json({ message: 'Usuario registrado correctamente' });

  } catch (error) {
    res.status(400).json({ message: 'Error al registrar usuario', error });
  }
});

// -------------------------
// LOGIN DE USUARIO
// -------------------------
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username, password });

    if (!user) {
      return res.status(401).json({ message: 'Error en la autenticación' });
    }

    res.json({ message: 'Autenticación exitosa' });

  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error });
  }
});

module.exports = router;
