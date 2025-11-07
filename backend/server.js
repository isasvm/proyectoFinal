import multer from "multer";
import dotenv from "dotenv";
dotenv.config();
import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

import session from "express-session";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./db.js";

// IMPORTA TUS ROUTERS
import productosRouter from "./routes/productos.js";
import usuariosRouter from "./routes/usuarios.js";
import pedidosRouter from "./routes/pedidos.js";
import pagosRouter from "./routes/pagos.js";

const app = express();
const PORT = 5000;

//  Rutas estáticas y middlewares base
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors()); // si necesitas sesión cross-origin: cors({ origin:"http://127.0.0.1:5500", credentials:true })
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

//  Conexión a DB
connectDB();

// Sesiones (si usas páginas con login)
app.use(session({
  secret: "joyeria_secreta_123",
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // true solo con HTTPS
}));

// RUTAS API (una sola vez)
app.use("/api/productos", productosRouter);
app.use("/api/usuarios", usuariosRouter);
app.use("/api/pedidos", pedidosRouter);
app.use("/api/pagos", pagosRouter);

app.post("/api/checkout", async (req, res) => {
  try {
    const { items } = req.body; // [{nombre, precio, cantidad}]
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Carrito vacío" });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      currency: "gtq",
      line_items: items.map(i => ({
        price_data: {
          currency: "gtq",
          product_data: { name: i.nombre },
          unit_amount: Math.round(Number(i.precio) * 100),
        },
        quantity: i.cantidad,
      })),
      success_url: process.env.SUCCESS_URL,
      cancel_url: process.env.CANCEL_URL,
    });

    res.json({ url: session.url });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "No se pudo crear la sesión de pago" });
  }
});

// Middleware para páginas protegidas
function checkLogin(req, res, next) {
  if (req.session.usuario) return next();
  res.redirect("/");
}

// Rutas de páginas (si usas vistas estáticas en /public)
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public", "index.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../public", "login.html"));
});

app.get("/contacto", (req, res) => {
  res.sendFile(path.join(__dirname, "../public", "contacto.html"));
});

app.get("/paneladmin", checkLogin, (req, res) => {
  res.sendFile(path.join(__dirname, "../public", "panelAdmin.html"));
});

app.get("/usuarios", checkLogin, (req, res) => {
  res.sendFile(path.join(__dirname, "../public", "usuarios.html"));
});

app.get("/catalogo", checkLogin, (req, res) => {
  res.sendFile(path.join(__dirname, "../public", "catalogo.html"));
});

app.get("/pedidos", checkLogin, (req, res) => {
  res.sendFile(path.join(__dirname, "../public", "pedidos.html"));
});

app.get("/pagos", checkLogin, (req, res) => {
  res.sendFile(path.join(__dirname, "../public", "pagos.html"));
});

app.get("/carrito", (req, res) => {
  res.sendFile(path.join(__dirname, "../public", "carrito.html"));
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.sendFile(path.join(__dirname, "../public", "login.html"));
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
