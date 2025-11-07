import mongoose from "mongoose";

const pagoSchema = new mongoose.Schema({
  pedidoId: { type: mongoose.Schema.Types.ObjectId, ref: "Pedido", required: true },
  monto: { type: Number, required: true },
  metodo: { type: String, default: "efectivo" }, // efectivo, tarjeta, etc
  fecha: { type: Date, default: Date.now },
  estado: { type: String, default: "pendiente" } // pendiente, completado
});

export default mongoose.model("Pago", pagoSchema);
