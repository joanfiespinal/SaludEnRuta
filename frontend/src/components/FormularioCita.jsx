import { useState } from 'react'
import { crearCita } from '../api.js'

export default function FormularioCita({ establecimiento, servicios }) {
  const [abierto, setAbierto] = useState(false)
  const [usuario, setUsuario] = useState('')
  const [servicioId, setServicioId] = useState(establecimiento.servicios[0]?.servicio_id || '')
  const [fecha, setFecha] = useState('')
  const [mensaje, setMensaje] = useState('')
  const disponibles = servicios.filter((s) => establecimiento.servicios.some((e) => e.servicio_id === s.id))
  async function enviar(e) {
    e.preventDefault(); setMensaje('')
    try { const c = await crearCita({ establecimiento_id: establecimiento.id, servicio_id: Number(servicioId), usuario, fecha }); setMensaje(`Solicitud #${c.id} registrada.`); setUsuario(''); setFecha('') }
    catch (err) { setMensaje(err.message) }
  }
  return <div className="cita">
    <button type="button" className="boton boton-secundario" onClick={() => setAbierto((v) => !v)}>{abierto ? 'Cerrar solicitud' : 'Solicitar cita'}</button>
    {abierto && <form onSubmit={enviar} className="mini-form">
      <label htmlFor="cita-nombre">Nombre</label><input id="cita-nombre" value={usuario} onChange={(e) => setUsuario(e.target.value)} required />
      <label htmlFor="cita-servicio">Servicio</label><select id="cita-servicio" value={servicioId} onChange={(e) => setServicioId(e.target.value)}>{disponibles.map((s) => <option key={s.id} value={s.id}>{s.nombre}</option>)}</select>
      <label htmlFor="cita-fecha">Fecha solicitada</label><input id="cita-fecha" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required />
      <button className="boton">Enviar solicitud</button>
      {mensaje && <p role="status">{mensaje}</p>}
    </form>}
  </div>
}
