import mongoose from "mongoose";

const pedidoSchema = new mongoose.Schema({
  productos: [{ nombre: String, cantidad: Number, precio: Number }],
  total: { type: Number, required: true },
  fecha: { type: Date, default: Date.now },
  estado: { type: String, default: "pendiente" }, // pendiente, enviado, entregado
  envio: {
    nombre: { type: String, required: true },
    direccion: { type: String, required: true },
    telefono: { type: String, required: true }
  }
});

export default mongoose.model("Pedido", pedidoSchema);
