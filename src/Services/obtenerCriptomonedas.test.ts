import { expect, test, vi, afterEach } from 'vitest';
import { obtenerCriptomonedas } from './obtenerCriptomonedas';

afterEach(() => {
  vi.unstubAllGlobals();
});

test('normaliza una respuesta exitosa', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        bitcoin: { usd: 60000 },
      }),
    })
  );

  const resultado = await obtenerCriptomonedas();

  expect(resultado).toEqual([
    { id: 'bitcoin', nombre: 'bitcoin', precioUsd: 60000 },
  ]);
});

test('lanza un error ante una respuesta no exitosa', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    })
  );

  await expect(obtenerCriptomonedas()).rejects.toThrow();
});