import { useState } from 'react';
import { useTransfer } from '@/context/TransferContext';
import coverCard from '@/assets/imgs/cover_card.jpg';
import walletIcon from '@/assets/imgs/wallet.png';
import inversionIcon from '@/assets/imgs/inversion.png';
import creditIcon from '@/assets/imgs/credit.png';
import secureIcon from '@/assets/imgs/secure.png';
import starIcon from '@/assets/imgs/star.png';

export function DashboardScreen() {
  const { navigate, currentScreen } = useTransfer();
  const [balanceVisible, setBalanceVisible] = useState(true);
  const decimalSpan = balanceVisible ? <span className="text-lg" style={{ fontSize: '0.75em' }}>,26</span> : null;

  return (
    <div className="flex flex-col flex-1 pb-2">
      {/* Greeting */}
      <div className="bg-white px-4 pt-4 pb-3">
        <p className="text-xs text-gray-400 mb-0.5">Bienvenida de vuelta 👋</p>
        <h2 className="text-lg font-bold text-gray-900">María López</h2>
      </div>

      {/* Balance card */}
      <div className="mx-4 mt-3 rounded-2xl p-5 text-white balance-card">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-s rgba(255, 255, 255, 1) mb-1 font-bold">Mi cuenta personal</p>
            <p className="text-xs text-blue-200 mb-1">Cuenta de ahorros</p>
            <p className="text-xs text-blue-200">****-665897-6777</p>
          </div>
          <img src={starIcon} alt="" aria-hidden="true" className="w-4 h-4 object-contain" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="text-xs text-blue-200/80">Saldo disponible</p>
            <button
              type="button"
              onClick={() => setBalanceVisible((v) => !v)}
              className="bg-transparent border-none cursor-pointer p-0 flex items-center"
              aria-label={balanceVisible ? 'Ocultar saldo' : 'Mostrar saldo'}
            >
              {balanceVisible ? (
                <svg width="16" height="16" fill="none" stroke="rgba(191,219,254,0.8)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              ) : (
                <svg width="16" height="16" fill="none" stroke="rgba(191,219,254,0.8)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              )}
            </button>
          </div>
          <p className="text-3xl font-bold">{balanceVisible ? <>$2.343.365{decimalSpan}</> : '••••••••'}</p>
        </div>
      </div>

      {/* Products grid */}
      <div className="px-4 mt-4">
        <p className="text-sm font-semibold text-gray-700 mb-2">Mis productos</p>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Cuenta negocio', sub: '2 productos',   color: 'rgba(255, 255, 255, 1)', text: 'rgba(48, 48, 48, 1)', icon: walletIcon },
            { label: "CDT'S",          sub: '1 inversión',   color: 'rgba(255, 255, 255, 1)', text: 'rgba(48, 48, 48, 1)', icon: inversionIcon },
            { label: 'Créditos',       sub: '3 obligaciones', color: 'rgba(255, 255, 255, 1)', text: 'rgba(48, 48, 48, 1)', icon: creditIcon },
            { label: 'Seguros',        sub: '1 póliza',      color: 'rgba(255, 255, 255, 1)', text: 'rgba(48, 48, 48, 1)', icon: secureIcon },
          ].map((p) => (
            <button
              key={p.label}
              type="button"
              className="rounded-xl p-3 text-left border-none cursor-pointer flex flex-col gap-2"
              style={{ background: p.color }}
            >
              <img src={p.icon} alt="" aria-hidden="true" className="w-6 h-6 object-contain" />
              <div>
                <p className="text-xs font-semibold mb-0.5" style={{ color: p.text }}>{p.label}</p>
                <p className="text-xs text-gray-500">{p.sub}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quick actions nav */}
      <div className="px-4 mt-4">
        <p className="text-sm font-semibold text-gray-700 mb-2">¿Qué quieres hacer hoy?</p>
        <div className="bg-white rounded-2xl shadow-sm flex">
          {([
            {
              id: 'home' as const,
              label: 'Inicio',
              action: () => navigate('home'),
              icon: (
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              ),
            },
            {
              id: 'pagar' as const,
              label: 'Pagar',
              action: () => {},
              icon: (
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                  <line x1="1" y1="10" x2="23" y2="10" />
                </svg>
              ),
            },
            {
              id: 'transferencias' as const,
              label: 'Transferir',
              action: () => navigate('transferencias'),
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
              id: 'menu' as const,
              label: 'Menú',
              action: () => {},
              icon: (
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" viewBox="0 0 24 24">
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              ),
            },
          ] as const).map((tab) => {
            const isActive = currentScreen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={tab.action}
                className="flex-1 flex flex-col items-center gap-0.5 py-3 border-none bg-transparent cursor-pointer"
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
      </div>

      {/* Secondary actions row */}
      <div className="px-4 mt-3">
        <div className="flex justify-around">
          {([
            {
              label: 'Recargar PSE',
              icon: (
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                  <circle cx="13" cy="13" r="13" fill="#003087" />
                  <text x="13" y="17" textAnchor="middle" fill="white" fontSize="8" fontWeight="700" fontFamily="sans-serif">PSE</text>
                </svg>
              ),
            },
            {
              label: 'Retiro en\ncorresponsal',
              icon: (
                <svg width="26" height="26" fill="none" stroke="#1B3180" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="4" y="2" width="14" height="20" rx="2" />
                  <line x1="8" y1="7" x2="16" y2="7" />
                  <line x1="8" y1="11" x2="16" y2="11" />
                  <polyline points="10 17 8 19 10 21" />
                  <line x1="8" y1="19" x2="14" y2="19" />
                </svg>
              ),
            },
            {
              label: 'Ver todo',
              icon: (
                <svg width="26" height="26" fill="none" stroke="#1B3180" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
              ),
            },
          ] as const).map((item) => (
            <button
              key={item.label}
              type="button"
              className="flex flex-col items-center gap-2 bg-transparent border-none cursor-pointer w-24"
            >
              <span className="w-14 h-14 rounded-full bg-white shadow-sm flex items-center justify-center">
                {item.icon}
              </span>
              <span className="text-[11px] text-gray-600 font-medium text-center leading-tight whitespace-pre-line">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Discover section */}
      <div className="px-4 mt-4">
        <p className="text-sm font-semibold text-gray-700 mb-2">Descubre más</p>
        <div className="flex gap-3 overflow-x-auto scroll-hide pb-1">
          <div
            className="rounded-2xl p-4 text-white flex-shrink-0 w-60 discover-card-1 gap-1 flex flex-col"
            style={{ backgroundImage: `linear-gradient(to right, rgba(27,49,128,0.92) 0%, rgba(27,49,128,0.55) 50%, transparent 100%), url(${coverCard})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <p className="text-sm font-bold">Protege tu negocio</p>
            <p className="text-xs text-blue-200/80 mb-1">Descubre nuestros seguros diseñados para emprendedoras como tú.</p>
            <button className="bg-yellow-400 p-0.5 rounded-[20px] text-xs w-1/2">Conocer más</button>
          </div>
          <div className="rounded-2xl p-4 text-white flex-shrink-0 w-60 discover-card-2 gap-1 flex flex-col">
            <p className="text-sm font-bold">Hasta 14% E.A.</p>
            <p className="text-xs text-cyan-200/80 mb-1">Descubre nuestros seguros diseñados para emprendedoras como tú.</p>
            <button className="bg-yellow-400 p-0.5 rounded-[20px] text-xs w-1/2">Conocer más</button>
          </div>
        </div>
      </div>

      {/* Solicitar banner */}
      <div className="mx-4 mt-4 bg-[#FFF8E8] rounded-2xl p-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-[#E65100]">Solicitar nuevo producto</p>
          <p className="text-xs text-gray-500 mt-0.5">Créditos, cuentas y seguros</p>
        </div>
        <svg width="20" height="20" fill="none" stroke="#E65100" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </div>
    </div>
  );
}
