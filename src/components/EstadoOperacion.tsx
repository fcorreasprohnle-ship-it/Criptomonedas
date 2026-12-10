import type { EstadoOperacionProps } from '../Types/criptomoneda';
export function EstadoOperacion({
  estado,
  mensajeError,
  onReintentar,
}: EstadoOperacionProps) {
  if (estado === 'Entregado') {
    return null;
  }

  if (estado === 'Iniciar') {
    return (
      <section className="estado-operacion" aria-live="polite">
        <p>
          Consulta los precios actuales de Bitcoin, Ethereum y Solana en USD.
        </p>
      </section>
    );
  }

  if (estado === 'Cargando') {
    return (
      <section className="estado-operacion" aria-live="polite">
        <p>Cargando cotizaciones desde CoinGecko...</p>
      </section>
    );
  }

  if (estado === 'Vacío') {
    return (
      <section className="estado-operacion" aria-live="polite">
        <p>No se encontraron criptomonedas con los criterios actuales.</p>
      </section>
    );
  }

  return (
    <section
      className="estado-operacion estado-operacion--error"
      role="alert"
    >
      <p>
        {mensajeError ??
          'No fue posible obtener las cotizaciones en este momento.'}
      </p>
      {onReintentar && (
        <button type="button" onClick={onReintentar}>
          Reintentar consulta
        </button>
      )}
    </section>
  );
}