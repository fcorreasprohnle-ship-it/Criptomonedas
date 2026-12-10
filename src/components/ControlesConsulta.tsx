import type { FormEvent } from 'react';
import type { IdCriptomoneda } from '../Types/criptomoneda';

export type FiltroCriptomoneda = 'todas' | IdCriptomoneda;

export type ControlesConsultaProps = {
  terminoBusqueda: string;
  filtroActivo: FiltroCriptomoneda;
  onCambioBusqueda: (valor: string) => void;
  onCambioFiltro: (filtro: FiltroCriptomoneda) => void;
  onConsultar: () => void;
};

export function ControlesConsulta({
  terminoBusqueda,
  filtroActivo,
  onCambioBusqueda,
  onCambioFiltro,
  onConsultar,
}: ControlesConsultaProps) {
  const manejarEnvio = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    onConsultar();
  };

  return (
    <form className="controles-consulta" onSubmit={manejarEnvio} noValidate>
      <div className="campo">
        <label htmlFor="busqueda-cripto">Buscar criptomoneda</label>
        <input
          id="busqueda-cripto"
          type="text"
          value={terminoBusqueda}
          placeholder="Ej. Bitcoin, eth, solana"
          onChange={(evento) => onCambioBusqueda(evento.target.value)}
        />
      </div>

      <div className="campo">
        <label htmlFor="selector-cripto">Activo seleccionado</label>
        <select
          id="selector-cripto"
          value={filtroActivo}
          onChange={(evento) =>
            onCambioFiltro(evento.target.value as FiltroCriptomoneda)
          }
        >
          <option value="todas">Todas (BTC, ETH, SOL)</option>
          <option value="bitcoin">Bitcoin (BTC)</option>
          <option value="ethereum">Ethereum (ETH)</option>
          <option value="solana">Solana (SOL)</option>
        </select>
      </div>

      <button type="submit">Consultar cotizaciones</button>
    </form>
  );
}