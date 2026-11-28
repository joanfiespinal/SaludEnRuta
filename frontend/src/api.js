// Capa de acceso a la API REST de SaludEnRuta (consumo con fetch).
const BASE = import.meta.env.VITE_API_URL ?? ''
let token = sessionStorage.getItem('saludenruta_token') || ''

export function establecerToken(nuevoToken) {
  token = nuevoToken || ''
  if (token) sessionStorage.setItem('saludenruta_token', token)
  else sessionStorage.removeItem('saludenruta_token')
}

async function pedir(ruta, opciones = {}) {
  let respuesta
  try {
    respuesta = await fetch(BASE + ruta, {
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      ...opciones,
    })
  } catch {
    throw new Error('No se pudo conectar con la API. Verifica que esté encendida en el puerto 3000.')
  }

  let datos = null
  try {
    datos = await respuesta.json()
  } catch {
    // la respuesta no trae JSON
  }

  if (!respuesta.ok) {
    const error = new Error(datos?.error || `Error ${respuesta.status} del servidor`)
    error.detalles = datos?.detalles ?? []
    throw error
  }
  return datos
}

export function listarEstablecimientos({ provincia = '', servicio = '' } = {}) {
  const params = new URLSearchParams()
  if (provincia) params.set('provincia', provincia)
  if (servicio) params.set('servicio', servicio)
  const consulta = params.toString()
  return pedir(`/api/establecimientos${consulta ? `?${consulta}` : ''}`)
}

export const obtenerEstablecimiento = (id) => pedir(`/api/establecimientos/${id}`)

export const crearEstablecimiento = (datos) =>
  pedir('/api/establecimientos', { method: 'POST', body: JSON.stringify(datos) })

export const actualizarEstablecimiento = (id, datos) =>
  pedir(`/api/establecimientos/${id}`, { method: 'PATCH', body: JSON.stringify(datos) })

export const eliminarEstablecimiento = (id) =>
  pedir(`/api/establecimientos/${id}`, { method: 'DELETE' })

export const listarServicios = () => pedir('/api/servicios')

export const iniciarSesion = (credenciales) =>
  pedir('/api/auth/login', { method: 'POST', body: JSON.stringify(credenciales) })

export const crearCita = (datos) =>
  pedir('/api/citas', { method: 'POST', body: JSON.stringify(datos) })

export const listarCitas = () => pedir('/api/citas')

export const listarHistorial = () => pedir('/api/historial')
