import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/joyeria"); 
    console.log("MongoDB conectado");
  } catch (err) {
    console.error("Error al conectar a MongoDB", err);
  }
};

export default connectDB;
