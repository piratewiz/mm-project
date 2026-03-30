export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div
        className="w-[46px] h-[46px] rounded-full overflow-hidden flex-shrink-0"
        style={{ background: 'radial-gradient(circle at 40% 40%, #FFD700 0%, #F5A800 40%, #1B3180 65%, #0F1D55 100%)' }}
      >
        <svg viewBox="0 0 46 46" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="23" cy="23" r="22" fill="#1B3180" />
          <path d="M16 10 Q18 8 21 9 L22 14 Q24 16 22 20 L20 26 Q19 30 21 33 L20 36 Q17 35 15 32 Q12 28 13 22 Q12 17 16 10Z" fill="#FFD700" opacity="0.85" />
          <path d="M24 9 Q27 8 29 10 L30 14 Q31 16 29 18 L28 20 Q30 22 29 25 L27 27 Q25 24 24 20 L23 15 Z" fill="#FFD700" opacity="0.7" />
          <ellipse cx="23" cy="23" rx="14" ry="22" fill="none" stroke="rgba(255,215,0,0.35)" strokeWidth="1" />
          <line x1="1" y1="23" x2="45" y2="23" stroke="rgba(255,215,0,0.35)" strokeWidth="1" />
          <line x1="1" y1="15" x2="45" y2="15" stroke="rgba(255,215,0,0.2)" strokeWidth="0.8" />
          <line x1="1" y1="31" x2="45" y2="31" stroke="rgba(255,215,0,0.2)" strokeWidth="0.8" />
          <circle cx="23" cy="23" r="22" fill="none" stroke="#FFD700" strokeWidth="1.5" />
        </svg>
      </div>
      <div>
        <div className="text-[#1B3180] font-bold text-[15px] leading-tight">Mundo Mujer</div>
        <div className="text-[#F5A800] text-[10px] font-semibold leading-tight">El Banco de la Comunidad</div>
      </div>
    </div>
  );
}
