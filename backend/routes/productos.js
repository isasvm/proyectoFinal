import express from "express";
import Producto from "../models/Productos.js";
import { authMiddleware } from "../middlewares/auth.js";
import multer from "multer";
import path from "path";
//Libreria utilizada para poder realizar la eliminacion en cascada de las imagnes de los registros guardados
import fs from "fs";

const router = express.Router();

// Configuración de Multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(process.cwd(), "../public/uploads")); // carpeta pública para imágenes
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// GET: todos los productos
router.get("/", async (req, res) => {
  const productos = await Producto.find();
  res.json(productos);
});

// POST: crear producto con imágenes
router.post("/", authMiddleware, upload.array("imagenes", 5), async (req, res) => {
  try {
    const { nombre, precio, stock, descripcion } = req.body;
    const imagenes = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    const nuevo = new Producto({
      nombre,
      precio,
      stock,
      descripcion,
      imagenes
    });

    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT: actualizar producto
router.put("/:id", authMiddleware, upload.array("imagenes", 5), async (req, res) => {
  try {
    const { nombre, precio, stock, descripcion, existingImages } = req.body;
    let updateData = { nombre, precio, stock, descripcion };

    // Convertir existingImages a array si viene
    const existingImgsArray = existingImages ? JSON.parse(existingImages) : [];

    // Si se suben nuevas imágenes, agregarlas
    const newImages = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    updateData.imagenes = [...existingImgsArray, ...newImages];

    const actualizado = await Producto.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(actualizado);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// DELETE: borrar producto

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    // Buscar el producto
    const producto = await Producto.findById(req.params.id);
    if (!producto) {
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    }

    // Borrar imágenes del disco
    if (producto.imagenes && producto.imagenes.length > 0) {
      producto.imagenes.forEach(imgPath => {
        const fullPath = path.join(process.cwd(), "../public", imgPath); // ruta completa
        fs.unlink(fullPath, (err) => {
          if (err) console.error("Error al borrar imagen:", fullPath, err);
        });
      });
    }

    // Borrar producto de la base de datos
    await Producto.findByIdAndDelete(req.params.id);

    res.json({ mensaje: "Producto eliminado" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar el producto" });
  }
});


export default router;
