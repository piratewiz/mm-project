import { useState, useEffect } from 'react';
import { useTransfer } from '@/context/TransferContext';
import { TRANSFER_COST } from '@/shared/constants/data';
import { formatCOP } from '@/shared/utils/format';
import { validateBalance, validateLimits, validateDescription, DEFAULT_LIMITS } from '@/shared/utils/validators';
import { NumericKeypad } from './NumericKeypad';

const MAX_DIGITS = 10;

export function MontoTransferirScreen() {
  const { selectedAccount, setAmount, setDescription, navigate } = useTransfer();
  const [digits, setDigits] = useState('');
  const [keypadOpen, setKeypadOpen] = useState(false);
  const [desc, setDesc] = useState('');

  useEffect(() => {
    if (!selectedAccount) navigate('transferencias');
  }, [selectedAccount, navigate]);

  const amount = digits === '' ? 0 : parseInt(digits, 10);
  const total = amount + TRANSFER_COST;
  const balance = selectedAccount?.balance ?? 0;

  const balanceCheck = validateBalance(amount, TRANSFER_COST, balance);
  const limitsCheck = validateLimits(amount, DEFAULT_LIMITS);
  const descCheck = validateDescription(desc);
  const isValid = balanceCheck.valid && limitsCheck.valid && descCheck.valid;

  if (!selectedAccount) return null;

  function handleDigit(d: string) {
    if (digits === '0') return; // prevent leading zeros
    if (digits.length >= MAX_DIGITS) return;
    setDigits((prev) => prev + d);
  }

  function handleDelete() {
    setDigits((prev) => prev.slice(0, -1));
  }

  function handleContinuar() {
    if (!isValid) return;
    setAmount(amount);
    setDescription(desc);
    navigate('confirmar');
  }

  const displayAmount = amount === 0 ? '$0' : formatCOP(amount);

  return (
    <div className="flex flex-col flex-1 bg-white">
      {/* Amount display area */}
      <div className="flex flex-col items-center px-4 pt-8 pb-4">
        <p className="text-xs text-gray-400 mb-3">¿Cuánto quieres transferir?</p>

        {/* Tappable amount */}
        <button
          type="button"
          className="text-4xl font-bold text-gray-900 border-none bg-transparent cursor-pointer pb-2 border-b-2 border-[#1B3180] mb-1"
          onClick={() => setKeypadOpen(true)}
          data-testid="amount-display"
          aria-label="Ingresar monto"
        >
          {displayAmount}
        </button>

        {/* Validation messages */}
        {amount > 0 && !balanceCheck.valid && (
          <p className="text-xs text-red-500 mt-2" role="alert" data-testid="error-balance">
            {balanceCheck.error}
          </p>
        )}
        {amount > 0 && balanceCheck.valid && !limitsCheck.valid && (
          <p className="text-xs text-red-500 mt-2" role="alert" data-testid="error-limits">
            {limitsCheck.error}
          </p>
        )}
        {amount === 0 && (
          <p className="text-xs text-gray-400 mt-2">Toca para ingresar el monto</p>
        )}
      </div>

      {/* Balance & cost info */}
      <div className="mx-4 bg-gray-50 rounded-xl p-3 flex flex-col gap-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">Saldo disponible</span>
          <span className="font-semibold text-gray-800">{selectedAccount ? formatCOP(balance) : '—'}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">Costo transferencia</span>
          <span className="font-semibold text-gray-800">{formatCOP(TRANSFER_COST)}</span>
        </div>
        {amount > 0 && (
          <div className="flex justify-between text-xs border-t border-gray-200 pt-1.5 mt-0.5">
            <span className="text-gray-700 font-medium">Total a debitar</span>
            <span className="font-bold text-[#1B3180]">{formatCOP(total)}</span>
          </div>
        )}
      </div>

      {/* Description field */}
      <div className="mx-4 mt-3">
        <label className="text-xs text-gray-500 mb-1 block" htmlFor="transfer-description">
          Descripción / Referencia <span className="text-gray-400">(Opcional)</span>
        </label>
        <input
          id="transfer-description"
          type="text"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          maxLength={60}
          placeholder="Ej: Pago arriendo"
          className="w-full text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 outline-none"
          data-testid="description-input"
        />
        {!descCheck.valid && (
          <p className="text-xs text-red-500 mt-1" role="alert" data-testid="error-description">
            {descCheck.error}
          </p>
        )}
      </div>

      {/* Keypad */}
      {keypadOpen && (
        <NumericKeypad onDigit={handleDigit} onDelete={handleDelete} />
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Continuar button */}
      <div className="px-4 pb-6 pt-2">
        <button
          type="button"
          onClick={handleContinuar}
          disabled={!isValid}
          className="btn-continuar w-full py-4 rounded-2xl text-sm font-bold border-none cursor-pointer"
          style={{
            background: isValid ? '#1B3180' : '#E5E7EB',
            color: isValid ? 'white' : '#9CA3AF',
            cursor: isValid ? 'pointer' : 'not-allowed',
          }}
          data-testid="btn-continuar"
        >
          Continuar
        </button>
      </div>
    </div>
  );
}
