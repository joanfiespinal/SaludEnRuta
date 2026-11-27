const crypto = require('node:crypto');
const bd = require('../data/bd');

const sesiones = new Map();

function iniciarSesion(req, res) {
  const { correo, clave } = req.body || {};
  const usuario = bd.usuarios.find((u) => u.correo === correo && u.clave === clave);
  if (!usuario) return res.status(401).json({ error: 'Credenciales incorrectas' });
  const token = crypto.randomUUID();
  sesiones.set(token, { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol });
  res.json({ token, usuario: sesiones.get(token) });
}

function requerirAutenticacion(req, res, next) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
  const usuario = token && sesiones.get(token);
  if (!usuario) return res.status(401).json({ error: 'Autenticación requerida' });
  req.usuario = usuario;
  next();
}

module.exports = { iniciarSesion, requerirAutenticacion };
