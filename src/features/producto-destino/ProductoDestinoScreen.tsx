import { useState } from 'react';
import { useTransfer } from '@/context/TransferContext';
import { BENEFICIARIES } from '@/shared/constants/data';
import { filterBeneficiaries } from '@/shared/utils/validators';
import type { Beneficiary } from '@/shared/types';

export function ProductoDestinoScreen() {
  const { selectBeneficiary, navigate } = useTransfer();
  const [query, setQuery] = useState('');

  const filtered = filterBeneficiaries(BENEFICIARIES, query);

  function handleSelect(bene: Beneficiary) {
    selectBeneficiary(bene);
    navigate('monto-transferir');
  }

  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <div className="bg-white px-4 pt-5 pb-3">
        <h3 className="text-base font-bold text-gray-900">Producto de destino</h3>
        <p className="text-xs text-gray-400 mt-0.5">Elige un beneficiario inscrito o uno nuevo</p>
      </div>

      {/* Search */}
      <div className="px-4 py-3 bg-white border-b border-gray-100">
        <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-3 py-2">
          <svg width="16" height="16" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Buscar beneficiario por nombre"
            className="flex-1 bg-transparent text-sm text-gray-700 outline-none border-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            data-testid="beneficiary-search"
          />
        </div>
      </div>

      {/* Inscribir link */}
      <div className="px-4 py-3 bg-white">
        <button type="button" className="text-[#1B3180] text-sm font-semibold flex items-center gap-1 border-none bg-transparent cursor-pointer p-0">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Inscribir nuevo beneficiario
        </button>
      </div>
      <div className="divider" />

      {/* Beneficiary list */}
      <div className="flex flex-col gap-3 px-4 py-3 bg-white">
        {filtered.length === 0 && (
          <p className="py-6 text-sm text-gray-400 text-center" data-testid="no-beneficiaries-msg">Sin resultados</p>
        )}
        {filtered.map((bene) => (
          <div key={bene.id} className="rounded-xl border border-gray-200 overflow-hidden">
            <button
              type="button"
              className="transfer-row w-full bg-transparent border-none text-left"
              onClick={() => handleSelect(bene)}
              data-testid={`beneficiary-item-${bene.id}`}
            >
              {/* Avatar */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold"
                style={{ background: bene.avatarBg, color: bene.avatarFg }}
              >
                {bene.initials}
              </div>

              {/* Info */}
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">{bene.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">{bene.bank} · {bene.numMasked}</p>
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
