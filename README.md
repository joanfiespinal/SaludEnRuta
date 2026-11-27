# SaludEnRuta — Proyecto final

Aplicación web del Grupo 4 de Lenguaje de Programación III (UASD). Ayuda a la ciudadanía de la Región Enriquillo a localizar establecimientos que ofrecen un servicio de salud, consultar horarios y requisitos, y administrar el directorio mediante una interfaz React conectada a una API REST.

> SaludEnRuta es informativa: no diagnostica ni sustituye la orientación de profesionales de salud.

## Integrantes

- Benson Ho Chen
- Abel Taveras
- Joanfi Espinal López
- José Peña

## Arquitectura

```text
Usuario → React/Vite → fetch JSON → API REST Express → archivo JSON persistente
                         ← respuesta JSON ←
```

- `frontend/`: React 19, componentes reutilizables, formularios, filtros, estados de carga/error y diseño responsive.
- `backend/`: Node.js + Express, autenticación, validación, CRUD, errores JSON y persistencia relacional simulada en `backend/data/establecimientos.json`.
- `docs/`: documentación de API, informe final, evidencias y presentación.

## Requisitos

- Node.js 20 o superior.
- npm 10 o superior.

## Instalación y ejecución local

Abra dos terminales desde esta carpeta.

**Terminal 1 — API**

```bash
cd backend
npm install
npm start
```

La API quedará en `http://localhost:3000`.

**Terminal 2 — React**

```bash
cd frontend
npm install
npm run dev
```

Abra la URL indicada por Vite, normalmente `http://localhost:5173`.

También puede ejecutar `iniciar-proyecto.bat` en Windows después de instalar las dependencias.

## Pruebas y compilación

```bash
cd backend
npm test

cd ../frontend
npm run lint
npm run build
```

## Funcionalidades

- Consulta y filtrado por provincia y servicio.
- Detalle con teléfono, ubicación, horarios, disponibilidad y requisitos.
- CRUD de establecimientos desde React: crear, consultar, editar y eliminar.
- Inicio de sesión administrativo; las escrituras requieren token Bearer.
- Seis entidades relacionadas: establecimientos, servicios, usuarios, citas, referencias e historial.
- Solicitud de citas, referencias territoriales e historial automático de cambios.
- Geolocalización del navegador para ordenar centros por distancia.
- Integración con datos abiertos de OpenStreetMap para visualizar cada ubicación.
- Validación en HTML y nuevamente en la API.
- Persistencia en JSON con escritura atómica.
- Respuestas y errores en formato JSON.
- Interfaz responsive, navegación por teclado, foco visible, etiquetas, regiones semánticas y mensajes accesibles.
- Pruebas automatizadas del estado, CRUD y validación de la API.

## API

La tabla completa, ejemplos de cuerpos y respuestas está en [`docs/API.md`](docs/API.md).

| Método | Endpoint | Función |
|---|---|---|
| GET | `/api/health` | Estado de la API |
| POST | `/api/auth/login` | Autenticación administrativa |
| GET | `/api/establecimientos` | Lista y filtros |
| GET | `/api/establecimientos/:id` | Detalle |
| POST | `/api/establecimientos` | Crear |
| PATCH | `/api/establecimientos/:id` | Editar |
| DELETE | `/api/establecimientos/:id` | Eliminar |
| GET | `/api/servicios` | Catálogo de servicios |
| GET | `/api/servicios/:id` | Detalle del servicio |
| GET | `/api/servicios/:id/establecimientos` | Centros por servicio |
| POST | `/api/citas` | Solicitar cita |
| GET | `/api/citas` | Consultar citas (administrador) |
| GET | `/api/referencias` | Rutas de referencia |
| GET | `/api/historial` | Historial de cambios (administrador) |

## Acceso de demostración

- Usuario: `admin@saludenruta.do`
- Contraseña: `Ruta2026*`

Son credenciales académicas de demostración. En producción deben sustituirse por usuarios creados de forma segura y contraseñas cifradas.

## Variables de entorno

- Backend: `PORT`, `CORS_ORIGIN`, `DATA_FILE`.
- Frontend: `VITE_API_URL` (vacía en desarrollo local porque Vite usa proxy).

## Enlaces de entrega

- Repositorio: **pendiente de colocar el enlace del repositorio del equipo**.
- Aplicación desplegada: **pendiente de colocar el enlace de publicación**.
- API desplegada: **pendiente de colocar el enlace de publicación**.

Estos tres valores deben completarse después de publicar. No se inventaron enlaces que aún no han sido confirmados.
