import { useTransfer } from '@/context/TransferContext';

const TABS = [
  {
    id: 'home',
    label: 'Inicio',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    id: 'pagar',
    label: 'Pagar',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
  {
    id: 'transferencias',
    label: 'Transferir',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <polyline points="17 1 21 5 17 9" />
        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
        <polyline points="7 23 3 19 7 15" />
        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
      </svg>
    ),
  },
  {
    id: 'menu',
    label: 'Menú',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" viewBox="0 0 24 24">
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    ),
  },
] as const;

type TabId = (typeof TABS)[number]['id'];

export function BottomNav() {
  const { currentScreen, navigate } = useTransfer();
  const active: TabId = currentScreen === 'home' ? 'home' : 'transferencias';

  return (
    <nav className="bg-white border-t border-gray-100 flex-shrink-0" aria-label="Navegación principal">
      <div className="flex">
        {TABS.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                if (tab.id === 'home' || tab.id === 'transferencias') {
                  navigate(tab.id);
                }
              }}
              className="flex-1 flex flex-col items-center gap-0.5 py-2.5 border-none bg-transparent cursor-pointer"
              aria-label={tab.label}
            >
              <span
                className="flex items-center justify-center w-10 h-7 rounded-2xl"
                style={{ background: isActive ? '#EEF1FB' : 'transparent', color: isActive ? '#1B3180' : '#9CA3AF' }}
              >
                {tab.icon}
              </span>
              <span style={{ fontSize: 11, color: isActive ? '#1B3180' : '#9CA3AF', fontWeight: isActive ? 600 : 400 }}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
