const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'saludenruta-'));
process.env.DATA_FILE = path.join(carpeta, 'db.json');
const bd = require('../src/data/bd');
const ctrl = require('../src/controllers/establecimientos');
const validar = require('../src/middleware/validarEstablecimiento');

function respuesta() {
  return {
    statusCode: 200,
    body: undefined,
    status(codigo) { this.statusCode = codigo; return this; },
    json(datos) { this.body = datos; return this; }
  };
}

const nuevo = {
  nombre: 'Centro de Salud de Prueba', tipo: 'Centro de Salud', provincia: 'Barahona',
  municipio: 'Barahona', direccion: 'Calle de Prueba 1', telefono: '809-555-0101',
  latitud: 18.2, longitud: -71.1,
  horarios: [{ dia: 'lunes', apertura: '08:00', cierre: '16:00' }],
  servicios: [{ servicio_id: 4, disponibilidad: 'disponible', requisitos: 'Cédula' }]
};

test.after(() => fs.rmSync(carpeta, { recursive: true, force: true }));

test('CRUD completo y persistente', () => {
  const crearRes = respuesta();
  ctrl.crear({ body: nuevo }, crearRes);
  assert.equal(crearRes.statusCode, 201);
  assert.ok(fs.existsSync(process.env.DATA_FILE));
  const id = crearRes.body.id;

  const obtenerRes = respuesta();
  ctrl.obtener({ params: { id } }, obtenerRes);
  assert.equal(obtenerRes.body.nombre, nuevo.nombre);

  const actualizarRes = respuesta();
  ctrl.actualizar({ params: { id }, body: { telefono: '809-555-0199' } }, actualizarRes);
  assert.equal(actualizarRes.body.telefono, '809-555-0199');

  const eliminarRes = respuesta();
  ctrl.eliminar({ params: { id } }, eliminarRes);
  assert.equal(eliminarRes.body.establecimiento.id, id);
  assert.equal(bd.establecimientos.some((e) => e.id === id), false);
});

test('validación completa acepta un registro válido', () => {
  let continuo = false;
  validar.completo({ body: nuevo }, respuesta(), () => { continuo = true; });
  assert.equal(continuo, true);
});

test('validación devuelve error JSON detallado', () => {
  const res = respuesta();
  validar.completo({ body: { nombre: 'X' } }, res, () => {});
  assert.equal(res.statusCode, 400);
  assert.equal(res.body.error, 'Datos inválidos');
  assert.ok(res.body.detalles.length > 0);
});
