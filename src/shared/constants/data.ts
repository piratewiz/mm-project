import type { Account, Beneficiary } from '@/shared/types';

export const TRANSFER_COST = 12_350;

export const ACCOUNTS: readonly Account[] = [
  {
    id: 'personal',
    ownerName: 'María López',
    label: 'Cuenta personal',
    type: 'Ahorro',
    numMasked: '****-665897-6777',
    balance: 2_343_365,
    balanceDisplay: '$2.343.365,26',
  },
  {
    id: 'negocio',
    ownerName: 'María López',
    label: 'Cuenta de negocio',
    type: 'Ahorro',
    numMasked: '****-665432-5643',
    balance: 12_343_365,
    balanceDisplay: '$12.343.365,00',
  },
];

export const BENEFICIARIES: readonly Beneficiary[] = [
  {
    id: '1',
    name: 'Leonardo Fabio Martínez',
    bank: 'Bancolombia',
    type: 'Ahorro',
    numMasked: '***-000321-15',
    initials: 'LM',
    avatarBg: '#7C86D4',
    avatarFg: 'white',
  },
  {
    id: '2',
    name: 'Lupita López',
    bank: 'Bancolombia',
    type: 'Ahorro',
    numMasked: '***-000351-25',
    initials: 'LL',
    avatarBg: '#9BC8C4',
    avatarFg: 'white',
  },
  {
    id: '3',
    name: 'Marco Paez',
    bank: 'Davivienda',
    type: 'Ahorro',
    numMasked: '***-000340-15',
    initials: 'MP',
    avatarBg: '#C8A96E',
    avatarFg: 'white',
  },
  {
    id: '4',
    name: 'Natalia Osorio',
    bank: 'BBVA',
    type: 'Ahorro',
    numMasked: '***-000340-20',
    initials: 'NO',
    avatarBg: '#E8EAF0',
    avatarFg: '#6B7280',
  },
  {
    id: '5',
    name: 'Roberto Carlos',
    bank: 'BBVA',
    type: 'Ahorro',
    numMasked: '***-000377-15',
    initials: 'JJ',
    avatarBg: '#6EC8B4',
    avatarFg: 'white',
  },
];
