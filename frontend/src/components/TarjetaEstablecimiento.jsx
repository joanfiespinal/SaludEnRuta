export default function TarjetaEstablecimiento({ establecimiento, seleccionado, onSeleccionar }) {
  const { nombre, tipo, provincia, municipio, telefono } = establecimiento
  return (
    <li>
      <article className={`tarjeta${seleccionado ? ' tarjeta-activa' : ''}`}>
        <h3>{nombre}</h3>
        <p className="etiqueta">{tipo}</p>
        <p>{municipio}, {provincia}</p>
        <p>Tel. <a href={`tel:${telefono}`}>{telefono}</a></p>
        {Number.isFinite(establecimiento.distancia) && <p><strong>{establecimiento.distancia.toFixed(1)} km</strong> desde tu ubicación</p>}
        <button
          type="button"
          className="boton boton-secundario"
          aria-pressed={seleccionado}
          onClick={() => onSeleccionar(establecimiento.id)}
        >
          {seleccionado ? 'Ocultar detalles' : 'Ver detalles'}
          <span className="solo-lectores"> de {nombre}</span>
        </button>
      </article>
    </li>
  )
}
