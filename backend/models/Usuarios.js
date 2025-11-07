import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  rol: { type: String, default: "usuario" }, // nuevo campo
  fechaRegistro: { type: Date, default: Date.now }
});

export default mongoose.model("Usuario", usuarioSchema);

