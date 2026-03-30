interface NumericKeypadProps {
  onDigit: (digit: string) => void;
  onDelete: () => void;
}

const ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['', '0', 'DEL'],
] as const;

export function NumericKeypad({ onDigit, onDelete }: NumericKeypadProps) {
  return (
    <div
      className="grid gap-2 p-4"
      style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}
      data-testid="numeric-keypad"
    >
      {ROWS.flat().map((key, i) => {
        if (key === '') {
          return <div key={`empty-${i}`} />;
        }
        if (key === 'DEL') {
          return (
            <button
              key="DEL"
              type="button"
              className="keypad-btn"
              onClick={onDelete}
              aria-label="Borrar"
            >
              <svg width="22" height="22" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
                <line x1="18" y1="9" x2="12" y2="15" /><line x1="12" y1="9" x2="18" y2="15" />
              </svg>
            </button>
          );
        }
        return (
          <button
            key={key}
            type="button"
            className="keypad-btn"
            onClick={() => onDigit(key)}
            aria-label={key}
          >
            <span style={{ fontSize: 23, fontWeight: 400, color: '#111827', lineHeight: 1 }}>{key}</span>
          </button>
        );
      })}
    </div>
  );
}
