import { useState } from 'react'
import { actualizarEstablecimiento } from '../api.js'

const PROVINCIAS = ['Barahona', 'Bahoruco', 'Independencia', 'Pedernales']
const TIPOS = ['Hospital', 'Centro de Atención Primaria', 'Centro de Salud']

export default function FormularioEdicion({ establecimiento, onGuardado, onCancelar }) {
  const [form, setForm] = useState({
    nombre: establecimiento.nombre, tipo: establecimiento.tipo, provincia: establecimiento.provincia,
    municipio: establecimiento.municipio, direccion: establecimiento.direccion,
    telefono: establecimiento.telefono, latitud: establecimiento.latitud, longitud: establecimiento.longitud,
  })
  const [errores, setErrores] = useState([])
  const [enviando, setEnviando] = useState(false)
  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function enviar(e) {
    e.preventDefault()
    setErrores([])
    setEnviando(true)
    try {
      const actualizado = await actualizarEstablecimiento(establecimiento.id, {
        ...form,
        nombre: form.nombre.trim(), municipio: form.municipio.trim(), direccion: form.direccion.trim(),
        telefono: form.telefono.trim(), latitud: Number(form.latitud), longitud: Number(form.longitud),
      })
      onGuardado(actualizado)
    } catch (error) {
      setErrores(error.detalles?.length ? error.detalles : [error.message])
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="panel editor" aria-labelledby="titulo-edicion">
      <div className="detalle-cabecera">
        <h2 id="titulo-edicion">Editar establecimiento</h2>
        <button type="button" className="boton boton-secundario" onClick={onCancelar}>Cancelar</button>
      </div>
      {errores.length > 0 && <div className="mensaje mensaje-error" role="alert"><strong>Revisa los datos:</strong><ul>{errores.map((e) => <li key={e}>{e}</li>)}</ul></div>}
      <form onSubmit={enviar}>
        <div className="rejilla">
          <div className="campo ancho"><label htmlFor="e-nombre">Nombre</label><input id="e-nombre" name="nombre" value={form.nombre} onChange={cambiar} required /></div>
          <div className="campo"><label htmlFor="e-tipo">Tipo</label><select id="e-tipo" name="tipo" value={form.tipo} onChange={cambiar}>{TIPOS.map((v) => <option key={v}>{v}</option>)}</select></div>
          <div className="campo"><label htmlFor="e-provincia">Provincia</label><select id="e-provincia" name="provincia" value={form.provincia} onChange={cambiar}>{PROVINCIAS.map((v) => <option key={v}>{v}</option>)}</select></div>
          <div className="campo"><label htmlFor="e-municipio">Municipio</label><input id="e-municipio" name="municipio" value={form.municipio} onChange={cambiar} required /></div>
          <div className="campo"><label htmlFor="e-telefono">Teléfono</label><input id="e-telefono" name="telefono" value={form.telefono} onChange={cambiar} pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" required /></div>
          <div className="campo ancho"><label htmlFor="e-direccion">Dirección</label><input id="e-direccion" name="direccion" value={form.direccion} onChange={cambiar} required /></div>
          <div className="campo"><label htmlFor="e-latitud">Latitud</label><input id="e-latitud" name="latitud" type="number" step="any" value={form.latitud} onChange={cambiar} required /></div>
          <div className="campo"><label htmlFor="e-longitud">Longitud</label><input id="e-longitud" name="longitud" type="number" step="any" value={form.longitud} onChange={cambiar} required /></div>
        </div>
        <button className="boton" disabled={enviando}>{enviando ? 'Guardando…' : 'Guardar cambios'}</button>
      </form>
    </section>
  )
}
