import { useEffect, useState } from 'react'
import { listarCitas } from '../api.js'
import Mensaje from './Mensaje.jsx'

export default function PanelCitas({ establecimientos, servicios }) {
  const [estado, setEstado] = useState({ cargando: true, error: '', citas: [] })
  const [recarga, setRecarga] = useState(0)

  useEffect(() => {
    let vigente = true
    setEstado((actual) => ({ ...actual, cargando: true, error: '' }))
    listarCitas()
      .then((r) => vigente && setEstado({ cargando: false, error: '', citas: r.citas }))
      .catch((e) => vigente && setEstado({ cargando: false, error: e.message, citas: [] }))
    return () => { vigente = false }
  }, [recarga])

  const nombreCentro = (id) => establecimientos.find((e) => e.id === id)?.nombre ?? `Establecimiento #${id}`
  const nombreServicio = (id) => servicios.find((s) => s.id === id)?.nombre ?? `Servicio #${id}`

  return (
    <section className="panel" aria-labelledby="titulo-citas">
      <div className="detalle-cabecera">
        <div>
          <h2 id="titulo-citas">Citas solicitadas</h2>
          <p className="subtexto">Panel administrativo · {estado.citas.length} solicitudes</p>
        </div>
        <button type="button" className="boton boton-secundario" onClick={() => setRecarga((n) => n + 1)}>Actualizar</button>
      </div>

      {estado.cargando && <Mensaje tipo="cargando">Cargando citas…</Mensaje>}
      {estado.error && <Mensaje tipo="error" onReintentar={() => setRecarga((n) => n + 1)}>{estado.error}</Mensaje>}
      {!estado.cargando && !estado.error && estado.citas.length === 0 && <Mensaje>No hay citas registradas.</Mensaje>}
      {!estado.cargando && !estado.error && estado.citas.length > 0 && (
        <div className="tabla-responsive">
          <table>
            <caption className="solo-lectores">Solicitudes de citas registradas</caption>
            <thead><tr><th scope="col">N.º</th><th scope="col">Paciente</th><th scope="col">Centro</th><th scope="col">Servicio</th><th scope="col">Fecha</th><th scope="col">Estado</th></tr></thead>
            <tbody>{estado.citas.map((c) => <tr key={c.id}>
              <td>{c.id}</td><td>{c.usuario}</td><td>{nombreCentro(c.establecimiento_id)}</td><td>{nombreServicio(c.servicio_id)}</td><td>{c.fecha}</td><td><span className="etiqueta">{c.estado}</span></td>
            </tr>)}</tbody>
          </table>
        </div>
      )}
    </section>
  )
}
