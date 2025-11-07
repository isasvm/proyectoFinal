// routes/pagos.js
import express from "express";
import Pago from "../models/Pagos.js";
import Pedido from "../models/Pedidos.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = express.Router();

// GET todos los pagos con datos del pedido
router.get("/", authMiddleware, async (req, res) => {
  try {
    const pagos = await Pago.find().populate({
      path: "pedidoId",
      select: "envio total estado" // solo los datos que necesitamos
    });
    res.json(pagos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST: crear pago
router.post("/", async (req, res) => {
  try {
    const nuevo = new Pago(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT: actualizar pago
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const actualizado = await Pago.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(actualizado);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE: eliminar pago
router.delete("/:id", authMiddleware, async (req, res) => {
  await Pago.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Pago eliminado" });
});

export default router;
