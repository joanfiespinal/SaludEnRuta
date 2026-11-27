import { useState } from 'react'
import { crearEstablecimiento } from '../api.js'

const PROVINCIAS = ['Barahona', 'Bahoruco', 'Independencia', 'Pedernales']
const TIPOS = ['Hospital', 'Centro de Atención Primaria', 'Centro de Salud']
const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo']
const DISPONIBILIDADES = ['disponible', 'limitada', 'no disponible']

const VACIO = {
  nombre: '', tipo: TIPOS[0], provincia: PROVINCIAS[0], municipio: '', direccion: '',
  telefono: '', latitud: '', longitud: '',
  dias: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes'], apertura: '08:00', cierre: '16:00',
  servicioId: '', disponibilidad: 'disponible', requisitos: '',
}

export default function FormularioEstablecimiento({ servicios, onCreado }) {
  const [form, setForm] = useState(VACIO)
  const [enviando, setEnviando] = useState(false)
  const [errores, setErrores] = useState([])
  const [exito, setExito] = useState('')

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const alternarDia = (dia) =>
    setForm({
      ...form,
      dias: form.dias.includes(dia) ? form.dias.filter((d) => d !== dia) : [...form.dias, dia],
    })

  async function enviar(e) {
    e.preventDefault()
    setExito('')
    setErrores([])
    setEnviando(true)
    const cuerpo = {
      nombre: form.nombre.trim(),
      tipo: form.tipo,
      provincia: form.provincia,
      municipio: form.municipio.trim(),
      direccion: form.direccion.trim(),
      telefono: form.telefono.trim(),
      latitud: form.latitud === '' ? undefined : Number(form.latitud),
      longitud: form.longitud === '' ? undefined : Number(form.longitud),
      horarios: DIAS.filter((d) => form.dias.includes(d)).map((dia) => ({
        dia, apertura: form.apertura, cierre: form.cierre,
      })),
      servicios: form.servicioId
        ? [{ servicio_id: Number(form.servicioId), disponibilidad: form.disponibilidad, requisitos: form.requisitos.trim() }]
        : [],
    }
    try {
      const creado = await crearEstablecimiento(cuerpo)
      setExito(`Se registró «${creado.nombre}».`)
      setForm(VACIO)
      onCreado(creado)
    } catch (err) {
      setErrores(err.detalles?.length ? err.detalles : [err.message])
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section id="panel-formulario" className="panel" aria-labelledby="titulo-formulario">
      <h2 id="titulo-formulario">Registrar un establecimiento</h2>
      <form onSubmit={enviar} noValidate>
        {errores.length > 0 && (
          <div className="mensaje mensaje-error" role="alert">
            <p><strong>No se pudo guardar. Corrige lo siguiente:</strong></p>
            <ul>{errores.map((m) => <li key={m}>{m}</li>)}</ul>
          </div>
        )}
        {exito && <p className="mensaje mensaje-exito" role="status">{exito}</p>}

        <div className="rejilla">
          <div className="campo">
            <label htmlFor="f-nombre">Nombre</label>
            <input id="f-nombre" name="nombre" value={form.nombre} onChange={cambiar} required autoComplete="off" />
          </div>
          <div className="campo">
            <label htmlFor="f-tipo">Tipo</label>
            <select id="f-tipo" name="tipo" value={form.tipo} onChange={cambiar}>
              {TIPOS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="campo">
            <label htmlFor="f-provincia">Provincia</label>
            <select id="f-provincia" name="provincia" value={form.provincia} onChange={cambiar}>
              {PROVINCIAS.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div className="campo">
            <label htmlFor="f-municipio">Municipio</label>
            <input id="f-municipio" name="municipio" value={form.municipio} onChange={cambiar} required />
          </div>
          <div className="campo ancho">
            <label htmlFor="f-direccion">Dirección</label>
            <input id="f-direccion" name="direccion" value={form.direccion} onChange={cambiar} required />
          </div>
          <div className="campo">
            <label htmlFor="f-telefono">Teléfono</label>
            <input id="f-telefono" name="telefono" value={form.telefono} onChange={cambiar}
              placeholder="809-000-0000" aria-describedby="ayuda-telefono" inputMode="tel" required />
            <small id="ayuda-telefono">Formato 809-000-0000</small>
          </div>
          <div className="campo">
            <label htmlFor="f-latitud">Latitud</label>
            <input id="f-latitud" name="latitud" type="number" step="any" value={form.latitud} onChange={cambiar} required />
          </div>
          <div className="campo">
            <label htmlFor="f-longitud">Longitud</label>
            <input id="f-longitud" name="longitud" type="number" step="any" value={form.longitud} onChange={cambiar} required />
          </div>
        </div>

        <fieldset>
          <legend>Horario de atención</legend>
          <div className="dias">
            {DIAS.map((d) => (
              <label key={d} className="casilla">
                <input type="checkbox" checked={form.dias.includes(d)} onChange={() => alternarDia(d)} /> {d}
              </label>
            ))}
          </div>
          <div className="rejilla">
            <div className="campo">
              <label htmlFor="f-apertura">Apertura</label>
              <input id="f-apertura" name="apertura" type="time" value={form.apertura} onChange={cambiar} required />
            </div>
            <div className="campo">
              <label htmlFor="f-cierre">Cierre</label>
              <input id="f-cierre" name="cierre" type="time" value={form.cierre} onChange={cambiar} required />
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend>Servicio que ofrece</legend>
          <div className="rejilla">
            <div className="campo">
              <label htmlFor="f-servicio">Servicio</label>
              <select id="f-servicio" name="servicioId" value={form.servicioId} onChange={cambiar} required>
                <option value="">Selecciona un servicio</option>
                {servicios.map((s) => <option key={s.id} value={s.id}>{s.nombre}</option>)}
              </select>
            </div>
            <div className="campo">
              <label htmlFor="f-disp">Disponibilidad</label>
              <select id="f-disp" name="disponibilidad" value={form.disponibilidad} onChange={cambiar}>
                {DISPONIBILIDADES.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="campo ancho">
              <label htmlFor="f-req">Requisitos</label>
              <input id="f-req" name="requisitos" value={form.requisitos} onChange={cambiar} required
                placeholder="Ej.: Cédula y orden médica" />
            </div>
          </div>
        </fieldset>

        <button type="submit" className="boton" disabled={enviando}>
          {enviando ? 'Guardando…' : 'Guardar establecimiento'}
        </button>
      </form>
    </section>
  )
}
