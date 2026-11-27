import { useState } from 'react'
import { establecerToken, iniciarSesion } from '../api.js'

export default function AccesoAdmin({ usuario, onAcceso, onSalir }) {
  const [abierto, setAbierto] = useState(false)
  const [correo, setCorreo] = useState('admin@saludenruta.do')
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')

  if (usuario) return <div className="sesion"><span>{usuario.nombre}</span><button className="boton boton-secundario" onClick={() => { establecerToken(''); onSalir() }}>Cerrar sesión</button></div>

  async function enviar(e) {
    e.preventDefault(); setError('')
    try { const r = await iniciarSesion({ correo, clave }); establecerToken(r.token); onAcceso(r.usuario); setAbierto(false); setClave('') }
    catch (e) { setError(e.message) }
  }
  return <div>
    <button className="boton" type="button" aria-expanded={abierto} onClick={() => setAbierto((v) => !v)}>Acceso administrativo</button>
    {abierto && <form className="acceso" onSubmit={enviar}>
      <label htmlFor="login-correo">Correo</label><input id="login-correo" type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} required />
      <label htmlFor="login-clave">Contraseña</label><input id="login-clave" type="password" value={clave} onChange={(e) => setClave(e.target.value)} required />
      {error && <p role="alert" className="error-texto">{error}</p>}
      <button className="boton">Entrar</button>
    </form>}
  </div>
}
