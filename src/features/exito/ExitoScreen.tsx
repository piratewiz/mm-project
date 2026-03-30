import { useEffect } from 'react';
import { useTransfer } from '@/context/TransferContext';
import { TRANSFER_COST } from '@/shared/constants/data';
import { formatCOP, formatDate } from '@/shared/utils/format';
import { Logo } from '@/shared/components/Logo';

export function ExitoScreen() {
  const { selectedAccount, selectedBeneficiary, amount, transactionId, timestamp, navigate, reset } = useTransfer();

  useEffect(() => {
    if (!selectedAccount || !selectedBeneficiary) navigate('home');
  }, [selectedAccount, selectedBeneficiary, navigate]);

  if (!selectedAccount || !selectedBeneficiary) return null;

  const account = selectedAccount;
  const beneficiary = selectedBeneficiary;
  const displayDate = timestamp ? formatDate(timestamp) : '—';
  const total = amount + TRANSFER_COST;

  function handleOtraTransferencia() {
    reset();
    navigate('transferencias');
  }

  function handleFinalizar() {
    reset();
    navigate('home');
  }

  function handleDescargar() {
    const lines = [
      '=== Comprobante de Transferencia ===',
      `No. transacción: ${transactionId}`,
      `Fecha y hora: ${displayDate}`,
      `Monto: ${formatCOP(amount)}`,
      `Total debitado: ${formatCOP(total)}`,
      `Beneficiario: ${beneficiary.name}`,
      `Banco destino: ${beneficiary.bank}`,
      `Cuenta destino: ${beneficiary.numMasked}`,
      `Cuenta origen: ${account.numMasked}`,
      '====================================',
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `comprobante-${transactionId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleCompartir() {
    const text = [
      '¡Transferencia exitosa!',
      `Monto: ${formatCOP(amount)}`,
      `Beneficiario: ${beneficiary.name}`,
      `No. transacción: ${transactionId}`,
      `Fecha: ${displayDate}`,
    ].join('\n');

    if (navigator.share) {
      navigator.share({ title: 'Comprobante de transferencia', text }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text).then(() => {
        alert('Información copiada al portapapeles');
      });
    }
  }

  return (
    <div className="flex flex-col flex-1 bg-white" data-testid="exito-screen">
      {/* Top area */}
      <div className="flex flex-col items-center pt-10 pb-6 px-4">
        <Logo />

        {/* Success icon */}
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mt-8 mb-4"
          style={{ background: '#E6F4EA' }}
        >
          <svg width="40" height="40" fill="none" stroke="#2E7D32" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h2 className="text-xl font-bold text-gray-900">¡Transferencia exitosa!</h2>

        <p className="text-3xl font-bold text-[#1B3180] mt-4" data-testid="exito-amount">
          {formatCOP(amount)}
        </p>
        <p className="text-xs text-gray-400 mt-1">Total debitado: {formatCOP(total)}</p>
      </div>

      {/* Transaction detail card */}
      <div className="mx-4 bg-gray-50 rounded-2xl overflow-hidden mb-4">
        {[
          { label: 'No. transacción',  value: transactionId,                  testId: 'exito-txid' },
          { label: 'Fecha y hora',     value: displayDate,                    testId: 'exito-date' },
          { label: 'Beneficiario',     value: selectedBeneficiary.name,       testId: 'exito-bene' },
          { label: 'Banco destino',    value: selectedBeneficiary.bank,       testId: '' },
          { label: 'Cuenta destino',   value: selectedBeneficiary.numMasked,  testId: '' },
          { label: 'Cuenta origen',    value: selectedAccount.numMasked,      testId: '' },
        ].map((row, idx, arr) => (
          <div key={row.label}>
            <div className="flex justify-between px-4 py-3">
              <span className="text-xs text-gray-400">{row.label}</span>
              <span
                className="text-xs font-semibold text-gray-800 text-right"
                {...(row.testId ? { 'data-testid': row.testId } : {})}
              >
                {row.value}
              </span>
            </div>
            {idx < arr.length - 1 && <div style={{ height: 1, background: '#F0F2F7', margin: '0 16px' }} />}
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="px-4 flex gap-2 mb-3">
        <button
          type="button"
          onClick={handleDescargar}
          className="flex-1 py-3 rounded-xl text-sm font-semibold text-[#1B3180] bg-[#EEF1FB] border-none cursor-pointer"
          data-testid="btn-descargar"
        >
          Descargar
        </button>
        <button
          type="button"
          onClick={handleCompartir}
          className="flex-1 py-3 rounded-xl text-sm font-semibold text-[#1B3180] bg-[#EEF1FB] border-none cursor-pointer"
          data-testid="btn-compartir"
        >
          Compartir
        </button>
      </div>

      <div className="px-4 pb-4 flex flex-col gap-2">
        <button
          type="button"
          onClick={handleOtraTransferencia}
          className="w-full py-4 rounded-2xl text-sm font-bold text-white border-none cursor-pointer"
          style={{ background: '#1B3180' }}
          data-testid="btn-otra-transferencia"
        >
          Hacer otra transferencia
        </button>
        <button
          type="button"
          onClick={handleFinalizar}
          className="w-full py-3 rounded-2xl text-sm font-semibold text-[#1B3180] bg-transparent border border-[#1B3180] cursor-pointer"
          data-testid="btn-finalizar"
        >
          Finalizar
        </button>
      </div>
    </div>
  );
}
