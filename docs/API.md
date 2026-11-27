# API REST de SaludEnRuta

Base local: `http://localhost:3000`. Todas las respuestas son JSON.

## Autenticación

`POST /api/auth/login` recibe `{ "correo": "admin@saludenruta.do", "clave": "Ruta2026*" }` y devuelve un token. POST, PATCH y DELETE de establecimientos, además de citas e historial administrativos, usan `Authorization: Bearer <token>`.

## Formato de errores

```json
{
  "error": "Datos inválidos",
  "detalles": ["El teléfono debe tener el formato 809-000-0000."]
}
```

## Establecimientos

### GET `/api/establecimientos`

Acepta `?provincia=Barahona` y `?servicio=4`. Devuelve `{ "total": 1, "establecimientos": [...] }`.

### GET `/api/establecimientos/:id`

Devuelve un establecimiento o `404`.

### POST `/api/establecimientos`

```json
{
  "nombre": "Centro de Salud Ejemplo",
  "tipo": "Centro de Salud",
  "provincia": "Barahona",
  "municipio": "Barahona",
  "direccion": "Calle Ejemplo 1",
  "telefono": "809-555-0101",
  "latitud": 18.208,
  "longitud": -71.1,
  "horarios": [{ "dia": "lunes", "apertura": "08:00", "cierre": "16:00" }],
  "servicios": [{ "servicio_id": 4, "disponibilidad": "disponible", "requisitos": "Cédula" }]
}
```

Devuelve `201` con el registro creado o `400` con detalles.

### PATCH `/api/establecimientos/:id`

Acepta uno o varios campos editables, por ejemplo `{ "telefono": "809-555-0199" }`. No permite cambiar `id` ni enviar un objeto vacío.

### DELETE `/api/establecimientos/:id`

Devuelve el registro eliminado. Si no existe, devuelve `404`.

## Servicios

- `GET /api/servicios`
- `GET /api/servicios/:id`
- `GET /api/servicios/:id/establecimientos`

## Códigos HTTP

- `200`: operación exitosa.
- `201`: recurso creado.
- `204`: respuesta CORS preflight.
- `400`: datos inválidos.
- `404`: recurso o ruta inexistente.
- `500`: error inesperado.

## Persistencia

El archivo conserva seis entidades relacionadas: establecimientos, servicios, usuarios, citas, referencias e historial. Se carga al iniciar y se guarda después de cada cambio. La escritura usa un archivo temporal y renombrado para reducir el riesgo de dejar JSON incompleto. Puede cambiarse la ruta con `DATA_FILE`.

## Gestión territorial

- `POST /api/citas`: registra una solicitud relacionada con establecimiento y servicio.
- `GET /api/citas`: lista citas; requiere autenticación.
- `GET /api/referencias`: devuelve rutas de referencia entre establecimientos.
- `GET /api/historial`: devuelve la trazabilidad de altas, cambios y eliminaciones; requiere autenticación.

El frontend usa `navigator.geolocation` para calcular distancias y OpenStreetMap como fuente abierta para el mapa territorial.
