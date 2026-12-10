import { ContadorFavoritos } from './components/ContadorFavoritos';
import { ListadoCriptomonedas } from './components/ListadoCriptomonedas';

export function App() {
  return (
    <main className="contenedor-principal">
      <header className="encabezado">
        <h1>Pulso Abierto</h1>
        <p>Cotizaciones en tiempo real de Bitcoin, Ethereum y Solana en USD</p>
        <ContadorFavoritos />
      </header>

      <ListadoCriptomonedas />
    </main>
  );
}

export default App;