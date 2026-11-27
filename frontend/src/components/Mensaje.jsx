// Estados de la interfaz: cargando, error y sin datos.
export default function Mensaje({ tipo, children, onReintentar }) {
  if (tipo === 'cargando') {
    return (
      <p className="mensaje" role="status">
        <span className="spinner" aria-hidden="true" /> {children ?? 'Cargando…'}
      </p>
    )
  }
  if (tipo === 'error') {
    return (
      <div className="mensaje mensaje-error" role="alert">
        <p>{children}</p>
        {onReintentar && (
          <button type="button" className="boton boton-secundario" onClick={onReintentar}>
            Reintentar
          </button>
        )}
      </div>
    )
  }
  return (
    <p className="mensaje" role="status">
      {children}
    </p>
  )
}
