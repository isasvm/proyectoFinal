import express from "express";
import Pedido from "../models/Pedidos.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = express.Router();

// GET todos los pedidos
router.get("/", authMiddleware, async (req, res) => {
  const pedidos = await Pedido.find();
  res.json(pedidos);
});

// POST: crear pedido
router.post("/", async (req, res) => {
  try {
    const nuevo = new Pedido(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT: actualizar pedido
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const actualizado = await Pedido.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(actualizado);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE: eliminar pedido
router.delete("/:id", authMiddleware, async (req, res) => {
  await Pedido.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Pedido eliminado" });
});

export default router;
