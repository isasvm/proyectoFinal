// backend/scripts/seedproductos.js
import connectDB from "../db.js";
import Productos from "../models/Productos.js";

async function run() {
  try {
    await connectDB();

    console.log("🗑️ Eliminando productos anteriores...");
    await Productos.deleteMany({});

    console.log("📦 Insertando productos nuevos...");
    await Productos.insertMany([
      {
        nombre: "Anillo Solitario",
        descripcion: "Oro 14k con zirconia.",
        precio: 850,
        categoria: "Anillos",
        material: "Oro 14k",
        imagen: "https://images.unsplash.com/photo-1595273670160-c1af8f1f0b09?q=80&w=1200&auto=format&fit=crop",
        codigo: "A001",
        talla: "6"
      },
      {
        nombre: "Collar Corazón",
        descripcion: "Plata 925 con dije.",
        precio: 620,
        categoria: "Collares",
        material: "Plata 925",
        imagen: "https://images.unsplash.com/photo-1560072810-1cffb09faf0f?q=80&w=1200&auto=format&fit=crop",
        codigo: "C102"
      },
      {
        nombre: "Aretes Perla",
        descripcion: "Perlas naturales, cierre dorado.",
        precio: 540,
        categoria: "Aretes",
        material: "Perlas",
        imagen: "https://images.unsplash.com/photo-1617038260897-41c66f3c9854?q=80&w=1200&auto=format&fit=crop",
        codigo: "E210"
      },
      {
        nombre: "Pulsera Minimal",
        descripcion: "Pulsera dorada ajustable.",
        precio: 430,
        categoria: "Pulseras",
        material: "Acero baño oro",
        imagen: "https://images.unsplash.com/photo-1523292562811-8fa7962a78c8?q=80&w=1200&auto=format&fit=crop",
        codigo: "P331"
      },
      {
        nombre: "Anillo Trío",
        descripcion: "Oro rosa con circones.",
        precio: 980,
        categoria: "Anillos",
        material: "Oro rosa",
        imagen: "https://images.unsplash.com/photo-1556228584-5b9d3602ec89?q=80&w=1200&auto=format&fit=crop",
        codigo: "A115"
      },
      {
        nombre: "Gargantilla Fina",
        descripcion: "Plata 925 con baño brillante.",
        precio: 510,
        categoria: "Collares",
        material: "Plata 925",
        imagen: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=1200&auto=format&fit=crop",
        codigo: "C205"
      }
    ]);

    console.log("✅ Productos creados correctamente!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error al crear productos:", err);
    process.exit(1);
  }
}

run();
