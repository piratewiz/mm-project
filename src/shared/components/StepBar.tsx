interface StepBarProps {
  label: string;
  progress: number; // 0–100
}

export function StepBar({ label, progress }: StepBarProps) {
  return (
    <div className="bg-white px-4 pt-3 pb-2 flex-shrink-0">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs text-gray-500">{label}</span>
        <span className="text-xs font-semibold text-[#1B3180]">{progress}%</span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${progress}%`, background: '#1B3180' }}
        />
      </div>
    </div>
  );
}
