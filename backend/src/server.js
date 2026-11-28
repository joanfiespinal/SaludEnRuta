const express = require('express');
const establecimientosRoutes = require('./routes/establecimientos');
const serviciosRoutes = require('./routes/servicios');
const { noEncontrado, errorInterno } = require('./middleware/errores');
const gestionRoutes = require('./routes/gestion');
const { iniciarSesion } = require('./middleware/autenticacion');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', process.env.CORS_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE,OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// Ruta de salud
app.get('/', (req, res) => {
  res.json({ nombre: 'SaludEnRuta API', version: '1.0.0', estado: 'funcionando' });
});

app.get('/api/health', (req, res) => res.json({ estado: 'ok', fecha: new Date().toISOString() }));
app.post('/api/auth/login', iniciarSesion);

// Routers
app.use('/api/establecimientos', establecimientosRoutes);
app.use('/api/servicios', serviciosRoutes);
app.use('/api', gestionRoutes);

// Errores 
app.use(noEncontrado);
app.use(errorInterno);

if (require.main === module) {
  app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
}

module.exports = app;

