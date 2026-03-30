import { useTransfer } from '@/context/TransferContext';

const TRANSFER_TYPES = [
  {
    id: 'interbancaria',
    label: 'Cuenta Banco Mundo Mujer',
    sub: 'Entre cuentas Mundo Mujer',
    icon: (
      <div className="w-10 h-10 rounded-xl bg-[#EEF1FB] flex items-center justify-center">
        <svg width="20" height="20" fill="none" stroke="#1B3180" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 0 1 4-4h14" />
          <polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 0 1-4 4H3" />
        </svg>
      </div>
    ),
    navigate: true,
  },
  {
    id: 'otros-bancos',
    label: 'Otros bancos',
    sub: 'Transferencia interbancaria',
    icon: (
      <div className="w-10 h-10 rounded-xl bg-[#E6F4EA] flex items-center justify-center">
        <svg width="20" height="20" fill="none" stroke="#2E7D32" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" />
        </svg>
      </div>
    ),
    navigate: false,
  },
  {
    id: 'llaves',
    label: 'Transferir con llaves',
    sub: 'Con número celular o correo',
    icon: (
      <div className="w-10 h-10 rounded-xl bg-[#FFF3E0] flex items-center justify-center">
        <svg width="20" height="20" fill="none" stroke="#E65100" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
        </svg>
      </div>
    ),
    navigate: false,
  },
  {
    id: 'qr',
    label: 'Transferir con QR',
    sub: 'Escanea y transfiere',
    icon: (
      <div className="w-10 h-10 rounded-xl bg-[#FCE4EC] flex items-center justify-center">
        <svg width="20" height="20" fill="none" stroke="#880E4F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" /><line x1="14" y1="14" x2="14" y2="14" />
          <line x1="21" y1="14" x2="21" y2="14" /><line x1="14" y1="21" x2="14" y2="21" />
          <line x1="21" y1="21" x2="21" y2="21" />
        </svg>
      </div>
    ),
    navigate: false,
  },
] as const;

export function TransferenciasScreen() {
  const { navigate } = useTransfer();

  return (
    <div className="flex flex-col flex-1 bg-white">
      {/* Section header */}
      <div className="px-4 pt-5 pb-3">
        <h3 className="text-base font-bold text-gray-900">Transferencias</h3>
        <p className="text-xs text-gray-400 mt-0.5">Elige el tipo de transferencia</p>
      </div>
      
      <div className="px-4 flex flex-col gap-3">
        {TRANSFER_TYPES.map((item) => (
          <div key={item.id} className="rounded-lg border border-gray-200 overflow-hidden">
            <button
              type="button"
              className="transfer-row py-3 w-full bg-transparent border-none text-left"
              onClick={() => item.navigate && navigate('producto-origen')}
            >
              {item.icon}
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{item.sub}</p>
              </div>
              <svg width="16" height="16" fill="none" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
