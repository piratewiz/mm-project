import { useEffect } from 'react';
import { useTransfer } from '@/context/TransferContext';
import { TRANSFER_COST } from '@/shared/constants/data';
import { formatCOP } from '@/shared/utils/format';

export function ConfirmarScreen() {
  const { selectedAccount, selectedBeneficiary, amount, completeTransfer, navigate } = useTransfer();

  useEffect(() => {
    if (!selectedAccount || !selectedBeneficiary) navigate('transferencias');
  }, [selectedAccount, selectedBeneficiary, navigate]);

  if (!selectedAccount || !selectedBeneficiary) return null;

  const total = amount + TRANSFER_COST;

  const rows = [
    { label: 'Monto a transferir', value: formatCOP(amount), editable: true, editTarget: 'monto-transferir' as const },
    { label: 'A',                  value: selectedBeneficiary.name,    editable: true, editTarget: 'producto-destino' as const },
    { label: 'Banco destino',      value: selectedBeneficiary.bank,    editable: false, editTarget: 'producto-destino' as const },
    { label: 'Cuenta destino',     value: selectedBeneficiary.numMasked, editable: false, editTarget: 'producto-destino' as const },
    { label: 'Desde',              value: selectedAccount.label,       editable: true, editTarget: 'producto-origen' as const },
    { label: 'Cuenta origen',      value: selectedAccount.numMasked,   editable: false, editTarget: 'producto-origen' as const },
    { label: 'Costo transferencia', value: formatCOP(TRANSFER_COST),   editable: false, editTarget: 'monto-transferir' as const },
  ] as const;

  return (
    <div className="flex flex-col flex-1 bg-white">
      {/* Header */}
      <div className="px-4 pt-5 pb-3">
        <h3 className="text-base font-bold text-gray-900">Confirma tu transferencia</h3>
        <p className="text-xs text-gray-400 mt-0.5">Revisa los detalles antes de continuar</p>
      </div>

      {/* Summary card */}
      <div className="mx-4 bg-gray-50 rounded-2xl overflow-hidden">
        {rows.map((row, idx) => (
          <div key={row.label}>
            <div className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="text-xs text-gray-400">{row.label}</p>
                <p className="text-sm font-semibold text-gray-900 mt-0.5">{row.value}</p>
              </div>
              {row.editable && (
                <button
                  type="button"
                  onClick={() => navigate(row.editTarget)}
                  className="text-[#1B3180] bg-transparent border-none cursor-pointer p-1"
                  aria-label={`Editar ${row.label}`}
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
              )}
            </div>
            {idx < rows.length - 1 && <div style={{ height: 1, background: '#F0F2F7', margin: '0 16px' }} />}
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="mx-4 mt-3 bg-[#EEF1FB] rounded-xl px-4 py-3 flex justify-between items-center">
        <span className="text-sm font-semibold text-[#1B3180]">Total a debitar</span>
        <span className="text-base font-bold text-[#1B3180]" data-testid="total-debit">{formatCOP(total)}</span>
      </div>

      <div className="flex-1" />

      {/* Transfer button */}
      <div className="px-4 pb-6 pt-2">
        <button
          type="button"
          onClick={completeTransfer}
          className="w-full py-4 rounded-2xl text-sm font-bold text-white border-none cursor-pointer"
          style={{ background: '#1B3180' }}
          data-testid="btn-transferir"
        >
          Transferir
        </button>
      </div>
    </div>
  );
}
