import { z } from 'zod';
import type { Criptomoneda, IdCriptomoneda } from '../Types/criptomoneda';

const precioMonedaSchema = z.object({
  usd: z.number().finite().nonnegative(),
});

const respuestaCoinGeckoSchema = z.object({
  bitcoin: precioMonedaSchema.optional(),
  ethereum: precioMonedaSchema.optional(),
  solana: precioMonedaSchema.optional(),
});

const METADATOS_CRIPTOS: Record<
  IdCriptomoneda,
  { nombre: string; simbolo: string }
> = {
  bitcoin: { nombre: 'Bitcoin', simbolo: 'btc' },
  ethereum: { nombre: 'Ethereum', simbolo: 'eth' },
  solana: { nombre: 'Solana', simbolo: 'sola' },
};

const COINGECKO_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';

export async function obtenerCriptomonedasUsd(
  signal?: AbortSignal
): Promise<Criptomoneda[]> {
  const respuesta = await fetch(COINGECKO_URL, { signal });

  if (!respuesta.ok) {
    throw new Error(
      `CoinGecko respondió con estado ${respuesta.status} (${respuesta.statusText}).`
    );
  }

  const datosCrudos: unknown = await respuesta.json();
  const parsed = respuestaCoinGeckoSchema.safeParse(datosCrudos);

  if (!parsed.success) {
    throw new Error(
      'La estructura de datos recibida desde CoinGecko no coincide con lo esperado.'
    );
  }

  const ids: IdCriptomoneda[] = ['bitcoin', 'ethereum', 'solana'];

  return ids
    .map((id) => {
      const precioUSD = parsed.data[id]?.usd;
      if (typeof precioUSD !== 'number') {
        return null;
      }

      return {
        id,
        nombre: METADATOS_CRIPTOS[id].nombre,
        simbolo: METADATOS_CRIPTOS[id].simbolo,
        precioUSD,
      };
    })
    .filter((item): item is Criptomoneda => item !== null);
}