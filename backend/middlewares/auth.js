export function authMiddleware(req, res, next) {
  if (req.session && req.session.usuario) {
    next(); // usuario logueado
  } else {
    res.status(401).json({ mensaje: "No autorizado, debes iniciar sesión" });
  }
}
