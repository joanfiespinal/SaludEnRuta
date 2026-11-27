const PROVINCIAS = ['Barahona', 'Bahoruco', 'Independencia', 'Pedernales']

export default function Filtros({ filtros, servicios, onCambio, onLimpiar }) {
  return (
    <form className="filtros" role="search" aria-label="Filtrar establecimientos" onSubmit={(e) => e.preventDefault()}>
      <div className="campo">
        <label htmlFor="filtro-provincia">Provincia</label>
        <select
          id="filtro-provincia"
          value={filtros.provincia}
          onChange={(e) => onCambio({ ...filtros, provincia: e.target.value })}
        >
          <option value="">Todas</option>
          {PROVINCIAS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
      <div className="campo">
        <label htmlFor="filtro-servicio">Servicio</label>
        <select
          id="filtro-servicio"
          value={filtros.servicio}
          onChange={(e) => onCambio({ ...filtros, servicio: e.target.value })}
        >
          <option value="">Todos</option>
          {servicios.map((s) => (
            <option key={s.id} value={s.id}>{s.nombre}</option>
          ))}
        </select>
      </div>
      <button type="button" className="boton boton-secundario" onClick={onLimpiar}>
        Limpiar filtros
      </button>
    </form>
  )
}
