import { Logo } from './Logo';

export function MainHeader() {
  return (
    <div className="bg-white px-4 py-3 flex items-center justify-between flex-shrink-0">
      <Logo />
      <div className="flex items-center gap-4">
        {/* Bell icon */}
        <button type="button" className="relative" aria-label="Notificaciones">
          <svg width="24" height="24" fill="none" stroke="#6B7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] flex items-center justify-center font-bold">3</span>
        </button>
        {/* Chat icon */}
        <button type="button" aria-label="Mensajes">
          <svg width="24" height="24" fill="none" stroke="#6B7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
