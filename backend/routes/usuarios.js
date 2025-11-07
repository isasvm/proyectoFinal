import express from "express";
import Usuario from "../models/Usuarios.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = express.Router();

// GET todos los usuarios
router.get("/", authMiddleware, async (req, res) => {
  const usuarios = await Usuario.find();
  res.json(usuarios);
});

// POST: crear usuario
router.post("/", authMiddleware, async (req, res) => {
  try {
    const nuevo = new Usuario(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT: actualizar usuario
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const actualizado = await Usuario.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(actualizado);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE: eliminar usuario
router.delete("/:id", authMiddleware, async (req, res) => {
  await Usuario.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Usuario eliminado" });
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await Usuario.findOne({ email, password });

  if (!user) {
    return res.status(401).json({ mensaje: "Credenciales incorrectas" });
  }

  // Guardar datos en la sesión
  req.session.usuario = {
    id: user._id,
    nombre: user.nombre,
    email: user.email
  };

  res.json({ mensaje: "Inicio de sesión exitoso", usuario: req.session.usuario });
});

// Logout
router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ mensaje: "Sesión cerrada" });
  });
});

export default router;
