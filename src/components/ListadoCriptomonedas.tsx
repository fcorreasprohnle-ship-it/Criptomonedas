import { useState, useEffect, useCallback } from 'react';
import {
  obtenerCriptomonedas,
  type Criptomoneda,
} from '../Services/obtenerCriptomonedas';
import { TarjetaCripto } from './TarjetaCripto';

type Estado = 'idle' | 'carga' | 'exito' | 'error';

export function ListadoCriptomonedas() {
  const [estado, setEstado] = useState<Estado>('idle');
  const [criptomonedas, setCriptomonedas] = useState<Criptomoneda[]>([]);

  const cargarCriptomonedas = useCallback(async () => {
    if (estado === 'carga') return;
    setEstado('carga');
    try {
      const datos = await obtenerCriptomonedas();
      setCriptomonedas(datos);
      setEstado('exito');
    } catch {
      setEstado('error');
    }
  }, [estado]);

  useEffect(() => {
    cargarCriptomonedas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (estado === 'carga') {
    return <p>Cargando...</p>;
  }

  if (estado === 'error') {
    return (
      <div>
        <p>No se pudieron cargar los datos.</p>
        <button onClick={cargarCriptomonedas}>Reintentar</button>
      </div>
    );
  }

  if (criptomonedas.length === 0) {
    return <p>No hay resultados.</p>;
  }

  return (
    <div>
      {criptomonedas.map((cripto) => (
        <TarjetaCripto
          key={cripto.id}
          id={cripto.id}
          nombre={cripto.nombre}
          precioUsd={cripto.precioUsd}
        />
      ))}
    </div>
  );
}