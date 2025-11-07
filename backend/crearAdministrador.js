import mongoose from "mongoose";
import Usuario from "./models/Usuarios.js";
import connectDB from "./db.js";

connectDB();

const admin = new Usuario({
  nombre: "Admin",
  email: "admin@joyeria.com",
  password: "1234",
  rol: "admin"
});

admin.save().then(() => {
  console.log("Usuario admin creado");
  mongoose.connection.close();
}).catch(err => console.log(err));
