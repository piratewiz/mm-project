export type ScreenId =
  | 'home'
  | 'transferencias'
  | 'producto-origen'
  | 'producto-destino'
  | 'monto-transferir'
  | 'confirmar'
  | 'procesando'
  | 'exito';

export interface Account {
  id: string;
  ownerName: string;
  label: string;
  type: 'Ahorro' | 'Corriente';
  numMasked: string;
  balance: number;
  balanceDisplay: string;
}

export interface Beneficiary {
  id: string;
  name: string;
  bank: string;
  type: 'Ahorro' | 'Corriente';
  numMasked: string;
  initials: string;
  avatarBg: string;
  avatarFg: string;
}
