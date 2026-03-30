import { useTransfer } from '@/context/TransferContext';
import { ACCOUNTS } from '@/shared/constants/data';
import { formatCOP } from '@/shared/utils/format';
import walletIcon from '@/assets/imgs/wallet.png';
import towerIcon from '@/assets/imgs/tower.png';

const ACCOUNT_ICONS: Record<string, string> = {
  personal: walletIcon,
  negocio: towerIcon,
};

export function ProductoOrigenScreen() {
  const { selectAccount, navigate } = useTransfer();

  function handleSelect(accountId: string) {
    const account = ACCOUNTS.find((a) => a.id === accountId);
    if (!account) return;
    selectAccount(account);
    navigate('producto-destino');
  }

  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <div className="bg-[rgba(255,255,255,1)] px-4 pt-5 pb-3">
        <h3 className="text-base font-bold text-gray-900">Producto de origen</h3>
        <p className="text-xs text-gray-400 mt-0.5">Elige la cuenta desde donde saldrá el dinero</p>
      </div>
      <div className="divider" />

      {/* Account cards */}
      <div className="flex flex-col gap-2 p-4">
        {ACCOUNTS.map((account) => (
          <button
            key={account.id}
            type="button"
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden account-card-btn"
            onClick={() => handleSelect(account.id)}
            data-testid={`account-item-${account.id}`}
          >
            <img src={ACCOUNT_ICONS[account.id] ?? walletIcon} alt="" aria-hidden="true" className="w-7 h-7 object-contain flex-shrink-0" />

            {/* Info */}
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">{account.label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{account.type} · {account.numMasked}</p>
              <div className="flex flex-col mt-1.5">
                <span className="text-xs text-gray-400">Saldo disponible</span>
                <span className="text-sm font-bold text-[#1B3180]">{formatCOP(account.balance)}</span>
              </div>
            </div>

            <svg width="16" height="16" fill="none" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
