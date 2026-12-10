export type Criptomoneda = {
  id: string;
  nombre: string;
  precioUsd: number;
};

export async function obtenerCriptomonedas(): Promise<Criptomoneda[]> {
  const url = new URL(
    '/api/v3/simple/price',
    'https://api.coingecko.com'
  );
  url.searchParams.set('ids', 'bitcoin,ethereum,solana');
  url.searchParams.set('vs_currencies', 'usd');

  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error(`La consulta falló con el estado ${respuesta.status}`);
  }

  const datos = await respuesta.json();

  return Object.entries(datos).map(([id, info]: [string, any]) => ({
    id,
    nombre: id,
    precioUsd: info?.usd ?? 0,
  }));
}