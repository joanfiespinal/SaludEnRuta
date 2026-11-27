import TarjetaEstablecimiento from './TarjetaEstablecimiento.jsx'

export default function ListaEstablecimientos({ establecimientos, seleccionadoId, onSeleccionar }) {
  return (
    <ul className="lista">
      {establecimientos.map((e) => (
        <TarjetaEstablecimiento
          key={e.id}
          establecimiento={e}
          seleccionado={e.id === seleccionadoId}
          onSeleccionar={onSeleccionar}
        />
      ))}
    </ul>
  )
}
