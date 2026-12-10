import { useFavoritosStore } from '../store/favoritosStore';

export function ContadorFavoritos() {
  const cantidad = useFavoritosStore((estado) => estado.favoritos.length);

  return <p>Favoritos: {cantidad}</p>;
  }