import { Logo } from './Logo';

interface SubflowHeaderProps {
  onBack: () => void;
  onClose: () => void;
}

export function SubflowHeader({ onBack, onClose }: SubflowHeaderProps) {
  return (
    <div className="bg-white px-2 py-3 flex items-center justify-between flex-shrink-0">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1 text-[#1B3180] font-medium text-sm px-2 py-1"
        aria-label="Volver"
      >
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M15 18l-6-6 6-6" />
        </svg>
        Volver
      </button>
      <Logo />
      <button
        type="button"
        onClick={onClose}
        className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-500"
        aria-label="Cerrar"
      >
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
