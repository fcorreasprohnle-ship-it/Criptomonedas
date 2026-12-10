export type IdCriptomoneda = 'bitcoin' | 'ethereum' | 'solana';

export type Criptomoneda = {
    id: IdCriptomoneda;
    nombre : string;
    simbolo : string;
    precioUSD : number; 
};

export type EstadoConsulta = "Iniciar" | "Cargando" | "Entregado" | "Vacío" | "Error";

export type TarjetaCriptomonedaProps = {
  criptomoneda: Criptomoneda;
  destacada: boolean;
  onToggleDestacada: (id: IdCriptomoneda) => void;
};

export type ListaCriptomonedasProps = {
  criptomonedas: Criptomoneda[];
  idsDestacados: IdCriptomoneda[];
  onToggleDestacada: (id: IdCriptomoneda) => void;
};

export type EstadoOperacionProps = {
  estado: EstadoConsulta;
  mensajeError?: string;
  onReintentar?: () => void;
};