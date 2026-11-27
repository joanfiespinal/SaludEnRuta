import { useEffect, useState } from 'react'
import { obtenerEstablecimiento } from '../api.js'
import Mensaje from './Mensaje.jsx'
import FormularioCita from './FormularioCita.jsx'

// Consulta GET /api/establecimientos/:id cada vez que cambia el id.
export default function DetalleEstablecimiento({ id, servicios, onCerrar, onEliminar, onEditar, puedeAdministrar }) {
  const [estado, setEstado] = useState({ cargando: true, error: '', datos: null })
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let vigente = true
    setEstado({ cargando: true, error: '', datos: null })
    obtenerEstablecimiento(id)
      .then((datos) => vigente && setEstado({ cargando: false, error: '', datos }))
      .catch((e) => vigente && setEstado({ cargando: false, error: e.message, datos: null }))
    return () => {
      vigente = false
    }
  }, [id, intento])

  const nombreServicio = (sid) => servicios.find((s) => s.id === sid)?.nombre ?? `Servicio ${sid}`
  const { cargando, error, datos } = estado

  return (
    <aside className="detalle" aria-labelledby="titulo-detalle">
      <div className="detalle-cabecera">
        <h2 id="titulo-detalle">{datos ? datos.nombre : 'Detalle del establecimiento'}</h2>
        <button type="button" className="boton boton-secundario" onClick={onCerrar}>Cerrar</button>
      </div>

      {cargando && <Mensaje tipo="cargando">Cargando detalle…</Mensaje>}
      {error && <Mensaje tipo="error" onReintentar={() => setIntento((n) => n + 1)}>{error}</Mensaje>}

      {datos && (
        <>
          <p className="etiqueta">{datos.tipo}</p>
          <p>{datos.direccion}. {datos.municipio}, {datos.provincia}.</p>
          <p>Teléfono: <a href={`tel:${datos.telefono}`}>{datos.telefono}</a></p>
          <p>
            <a
              href={`https://www.openstreetmap.org/?mlat=${datos.latitud}&mlon=${datos.longitud}#map=16/${datos.latitud}/${datos.longitud}`}
              target="_blank"
              rel="noreferrer"
            >
              Ver ubicación en el mapa (se abre en otra pestaña)
            </a>
          </p>
          <iframe className="mapa" title={`Mapa de ${datos.nombre}`} loading="lazy" src={`https://www.openstreetmap.org/export/embed.html?bbox=${datos.longitud - .02}%2C${datos.latitud - .02}%2C${datos.longitud + .02}%2C${datos.latitud + .02}&layer=mapnik&marker=${datos.latitud}%2C${datos.longitud}`} />

          <h3>Horarios</h3>
          <table>
            <caption className="solo-lectores">Horarios de atención</caption>
            <thead>
              <tr><th scope="col">Día</th><th scope="col">Apertura</th><th scope="col">Cierre</th></tr>
            </thead>
            <tbody>
              {datos.horarios.map((h) => (
                <tr key={h.dia}>
                  <th scope="row">{h.dia}</th><td>{h.apertura}</td><td>{h.cierre}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Servicios</h3>
          <ul className="servicios">
            {datos.servicios.map((s) => (
              <li key={s.servicio_id}>
                <strong>{nombreServicio(s.servicio_id)}</strong> · {s.disponibilidad}
                <br />
                <span className="requisitos">Requisitos: {s.requisitos}</span>
              </li>
            ))}
          </ul>

          <FormularioCita establecimiento={datos} servicios={servicios} />
          {puedeAdministrar && <div className="acciones">
            <button type="button" className="boton" onClick={() => onEditar(datos)}>Editar</button>
            <button type="button" className="boton boton-peligro" onClick={() => onEliminar(datos)}>Eliminar</button>
          </div>}
        </>
      )}
    </aside>
  )
}
