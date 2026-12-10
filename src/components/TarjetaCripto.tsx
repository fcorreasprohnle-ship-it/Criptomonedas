import { useFavoritosStore } from '../store/favoritosStore';

type TarjetaCriptoProps = {
  id: string;
  nombre: string;
  precioUsd: number;
};

export function TarjetaCripto({ id, nombre, precioUsd }: TarjetaCriptoProps) {
  const esFavorito = useFavoritosStore((estado) => estado.favoritos.includes(id));
  const alternarFavorito = useFavoritosStore((estado) => estado.alternarFavorito);

  return (
    <div>
      <h3>{nombre}</h3>
      <p>Precio: {precioUsd}</p>
      <button onClick={() => alternarFavorito(id)}>
        {esFavorito ? 'Favorito' : 'Marcar favorito'}
      </button>
    </div>
  );
}