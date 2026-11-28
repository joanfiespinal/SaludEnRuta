import AccesoAdmin from './AccesoAdmin.jsx'

export default function Encabezado({ formularioAbierto, onAlternarFormulario, usuario, onAcceso, onSalir }) {
  return (
    <header className="encabezado">
      <div className="contenedor encabezado-interno">
        <div className="marca">
          <span className="logo-fondo">
            <img
  src={`${import.meta.env.BASE_URL}logo-saludenruta.svg`}
  alt="Logo SaludEnRuta"
  width="48"
  height="48"
/>
          </span>
          <div>
            <h1>SaludEnRuta</h1>
            <p className="lema">Encuentra dónde recibir un servicio de salud en la Región Enriquillo.</p>
          </div>
        </div>
        {usuario && <button
          type="button"
          className="boton"
          aria-expanded={formularioAbierto}
          aria-controls="panel-formulario"
          onClick={onAlternarFormulario}
        >
          {formularioAbierto ? 'Cerrar formulario' : 'Registrar establecimiento'}
        </button>}
        <AccesoAdmin usuario={usuario} onAcceso={onAcceso} onSalir={onSalir} />
      </div>
    </header>
  )
}
