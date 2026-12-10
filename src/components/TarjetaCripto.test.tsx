// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, beforeEach } from 'vitest';
import { TarjetaCripto } from './TarjetaCripto';
import { useFavoritosStore } from '../store/favoritosStore';

beforeEach(() => {
  useFavoritosStore.setState({ favoritos: [] });
});

test('marca la criptomoneda como favorita al hacer clic', async () => {
  const usuario = userEvent.setup();
  render(<TarjetaCripto id="bitcoin" nombre="Bitcoin" precioUsd={60000} />);

  const boton = screen.getByRole('button', { name: /marcar favorito/i });
  await usuario.click(boton);

  expect(
    screen.getByRole('button', { name: /favorito/i })
  ).toBeInTheDocument();
});