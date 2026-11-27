# SaludEnRuta · Frontend en React

Migración del frontend de SaludEnRuta (Grupo 4, Lenguaje de Programación III, UASD) a **React + Vite**, consumiendo la API REST propia del proyecto (`api-saludenruta`).

## Cómo ejecutarlo

Se necesitan dos terminales.

1. **API** (carpeta `api-saludenruta`, puerto 3000):
   ```bash
   npm install
   npm start
   ```
2. **React** (esta carpeta):
   ```bash
   npm install
   npm run dev
   ```
   Abrir la dirección que muestre Vite (normalmente `http://localhost:5173`).

Vite redirige las llamadas `/api/...` hacia `http://localhost:3000` (ver `vite.config.js`), por lo que no hace falta modificar la API ni configurar CORS. Si la API está en otra dirección, crear un archivo `.env` con `VITE_API_URL=http://servidor:3000`.

## Funcionalidades

- **Listado** de establecimientos (`GET /api/establecimientos`) con filtros por provincia y servicio, que vuelven a consultar la API.
- **Detalle** de un establecimiento (`GET /api/establecimientos/:id`): dirección, teléfono, mapa, horarios y servicios con requisitos.
- **Formulario** para registrar un establecimiento (`POST /api/establecimientos`), mostrando los errores de validación que devuelve la API.
- **Eliminar** un establecimiento (`DELETE /api/establecimientos/:id`) con confirmación.
- **Editar** un establecimiento (`PATCH /api/establecimientos/:id`).
- **Autenticación administrativa** antes de crear, editar o eliminar.
- **Solicitud de citas** relacionada con establecimiento y servicio.
- **Geolocalización** para ordenar centros por distancia.
- **Mapa territorial** integrado con datos abiertos de OpenStreetMap.
- La interfaz se actualiza sin recargar la página.

## Requisitos del hito y dónde se cumplen

| Requisito | Dónde |
|---|---|
| App React creada con Vite | Todo el proyecto |
| Al menos 4 componentes reutilizables | `src/components/`: Encabezado, Filtros, TarjetaEstablecimiento, ListaEstablecimientos, DetalleEstablecimiento, FormularioEstablecimiento, Mensaje |
| `props` | `App` hacia los componentes (`establecimientos`, `filtros`, `onSeleccionar`, `servicios`…) |
| `useState` | `App.jsx`, `FormularioEstablecimiento.jsx`, `DetalleEstablecimiento.jsx` |
| Lista de datos de la API | `ListaEstablecimientos` + `TarjetaEstablecimiento` |
| Formulario funcional | `FormularioEstablecimiento.jsx` |
| `fetch()` a la API propia | `src/api.js` |
| `useEffect` | `App.jsx` (servicios y lista) y `DetalleEstablecimiento.jsx` |
| Estados de carga, error y datos | `Mensaje.jsx` (cargando, error con «Reintentar», sin resultados) |
| Accesibilidad, usabilidad y responsive | Etiquetas en cada campo, enlace «Saltar al contenido», `role="alert"`/`status`, foco visible, botones de 44 px, tabla con encabezados, diseño adaptable (`src/index.css`) |

## Estructura

```text
src/
├── main.jsx
├── App.jsx            estado principal y carga de datos
├── api.js             funciones fetch hacia la API
├── index.css          estilos responsive y accesibles
└── components/
```
