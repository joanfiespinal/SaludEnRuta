import { useEffect, useState } from 'react'
import { eliminarEstablecimiento, listarEstablecimientos, listarServicios } from './api.js'
import Encabezado from './components/Encabezado.jsx'
import Filtros from './components/Filtros.jsx'
import ListaEstablecimientos from './components/ListaEstablecimientos.jsx'
import DetalleEstablecimiento from './components/DetalleEstablecimiento.jsx'
import FormularioEstablecimiento from './components/FormularioEstablecimiento.jsx'
import Mensaje from './components/Mensaje.jsx'
import FormularioEdicion from './components/FormularioEdicion.jsx'
import PanelCitas from './components/PanelCitas.jsx'

const FILTROS_VACIOS = { provincia: '', servicio: '' }

function distanciaKm(a, b) {
  const rad = (v) => v * Math.PI / 180
  const dLat = rad(b.latitud - a.latitud); const dLon = rad(b.longitud - a.longitud)
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.latitud)) * Math.cos(rad(b.latitud)) * Math.sin(dLon / 2) ** 2
  return 6371 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x))
}

export default function App() {
  const [servicios, setServicios] = useState([])
  const [establecimientos, setEstablecimientos] = useState([])
  const [filtros, setFiltros] = useState(FILTROS_VACIOS)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [recarga, setRecarga] = useState(0)
  const [seleccionadoId, setSeleccionadoId] = useState(null)
  const [formularioAbierto, setFormularioAbierto] = useState(false)
  const [aviso, setAviso] = useState('')
  const [editando, setEditando] = useState(null)
  const [usuario, setUsuario] = useState(null)
  const [ubicacion, setUbicacion] = useState(null)

  // Catálogo de servicios: se carga una sola vez.
  useEffect(() => {
    listarServicios()
      .then((r) => setServicios(r.servicios))
      .catch(() => setServicios([]))
  }, [])

  // Lista de establecimientos: se vuelve a pedir al cambiar filtros o al forzar recarga.
  useEffect(() => {
    let vigente = true
    setCargando(true)
    setError('')
    listarEstablecimientos(filtros)
      .then((r) => vigente && setEstablecimientos(r.establecimientos))
      .catch((e) => vigente && setError(e.message))
      .finally(() => vigente && setCargando(false))
    return () => {
      vigente = false
    }
  }, [filtros, recarga])

  const alternarSeleccion = (id) => setSeleccionadoId((actual) => (actual === id ? null : id))

  function alCrear(nuevo) {
    setAviso(`Se registró «${nuevo.nombre}».`)
    setRecarga((n) => n + 1)
  }

  function alActualizar(actualizado) {
    setEditando(null)
    setAviso(`Se actualizaron los datos de «${actualizado.nombre}».`)
    setRecarga((n) => n + 1)
  }

  async function alEliminar(est) {
    if (!window.confirm(`¿Eliminar «${est.nombre}»? Esta acción no se puede deshacer.`)) return
    try {
      await eliminarEstablecimiento(est.id)
      setSeleccionadoId(null)
      setAviso(`Se eliminó «${est.nombre}».`)
      setRecarga((n) => n + 1)
    } catch (e) {
      setAviso(`No se pudo eliminar: ${e.message}`)
    }
  }

  function localizar() {
    if (!navigator.geolocation) return setAviso('Este navegador no permite geolocalización.')
    setAviso('Solicitando ubicación…')
    navigator.geolocation.getCurrentPosition(
      (p) => { setUbicacion({ latitud: p.coords.latitude, longitud: p.coords.longitude }); setAviso('Resultados ordenados desde tu ubicación aproximada.') },
      () => setAviso('No fue posible obtener la ubicación. Puedes seguir usando los filtros.'),
      { enableHighAccuracy: false, timeout: 8000 }
    )
  }

  const resultados = ubicacion
    ? establecimientos.map((e) => ({ ...e, distancia: distanciaKm(ubicacion, e) })).sort((a, b) => a.distancia - b.distancia)
    : establecimientos

  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <Encabezado
        formularioAbierto={formularioAbierto}
        onAlternarFormulario={() => setFormularioAbierto((v) => !v)}
        usuario={usuario}
        onAcceso={(u) => { setUsuario(u); setAviso(`Sesión iniciada como ${u.nombre}.`) }}
        onSalir={() => { setUsuario(null); setFormularioAbierto(false); setEditando(null); setAviso('Sesión administrativa cerrada.') }}
      />
      <main id="contenido" className="contenedor">
        <p className="aviso-legal">
          SaludEnRuta no diagnostica: solo informa dónde se ofrece cada servicio, sus horarios y requisitos.
        </p>

        {formularioAbierto && <FormularioEstablecimiento servicios={servicios} onCreado={alCrear} />}
        {editando && <FormularioEdicion establecimiento={editando} onGuardado={alActualizar} onCancelar={() => setEditando(null)} />}
        {usuario && <PanelCitas establecimientos={establecimientos} servicios={servicios} />}

        <p className="aviso" role="status" aria-live="polite">{aviso}</p>

        <section aria-labelledby="titulo-lista">
          <h2 id="titulo-lista">Establecimientos de salud</h2>
          <Filtros
            filtros={filtros}
            servicios={servicios}
            onCambio={setFiltros}
            onLimpiar={() => setFiltros(FILTROS_VACIOS)}
          />
          <div className="herramientas-ubicacion">
            <button type="button" className="boton boton-secundario" onClick={localizar}>Usar mi ubicación</button>
            {ubicacion && <button type="button" className="boton boton-secundario" onClick={() => setUbicacion(null)}>Quitar orden por distancia</button>}
          </div>

          {cargando && <Mensaje tipo="cargando">Cargando establecimientos…</Mensaje>}
          {!cargando && error && (
            <Mensaje tipo="error" onReintentar={() => setRecarga((n) => n + 1)}>{error}</Mensaje>
          )}
          {!cargando && !error && establecimientos.length === 0 && (
            <Mensaje>No hay establecimientos que coincidan con la búsqueda.</Mensaje>
          )}
          {!cargando && !error && establecimientos.length > 0 && (
            <>
              <p role="status" className="conteo">
                {resultados.length} {resultados.length === 1 ? 'resultado' : 'resultados'}
              </p>
              <div className={`diseno${seleccionadoId ? ' con-detalle' : ''}`}>
                <ListaEstablecimientos
                  establecimientos={resultados}
                  seleccionadoId={seleccionadoId}
                  onSeleccionar={alternarSeleccion}
                />
                {seleccionadoId && (
                  <DetalleEstablecimiento
                    id={seleccionadoId}
                    servicios={servicios}
                    onCerrar={() => setSeleccionadoId(null)}
                    onEliminar={alEliminar}
                    onEditar={setEditando}
                    puedeAdministrar={Boolean(usuario)}
                  />
                )}
              </div>
            </>
          )}
        </section>
      </main>
      <footer className="pie">
        <div className="contenedor">Grupo 4 · Lenguaje de Programación III · UASD</div>
      </footer>
    </>
  )
}
