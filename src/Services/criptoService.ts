export type CriptoPrecio = {
  id: string;
  nombre: string;
  precioUsd: number;
};

const NOMBRES: Record<string, string> = {
  bitcoin: "Bitcoin",
  ethereum: "Ethereum",
  solana: "Solana",
};

export async function obtenerPreciosCripto(
  ids: string[] = ["bitcoin", "ethereum", "solana"]
): Promise<CriptoPrecio[]> {
  const url = new URL("https://api.coingecko.com/api/v3/simple/price");
  url.searchParams.set("ids", ids.join(","));
  url.searchParams.set("vs_currencies", "usd");

  const respuesta = await fetch(url.toString());

  if (!respuesta.ok) {
    throw new Error(`Error al consultar precios (HTTP ${respuesta.status})`);
  }

  const datosCrudos: Record<string, { usd?: number }> = await respuesta.json();

  return ids.flatMap((id) => {
    const precio = datosCrudos[id]?.usd;
    if (typeof precio !== "number") return [];
    return [{ id, nombre: NOMBRES[id] ?? id, precioUsd: precio }];
  });
}