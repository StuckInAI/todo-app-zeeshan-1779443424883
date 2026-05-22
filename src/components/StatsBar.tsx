type StatsBarProps = {
  activeCount: number;
  completedCount: number;
};

export default function StatsBar({ activeCount, completedCount }: StatsBarProps) {
  const total = activeCount + completedCount;
  const pct = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  return (
    <div className="mb-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-semibold text-gray-500">
          {activeCount} task{activeCount !== 1 ? 's' : ''} remaining
        </span>
        <span className="text-xs font-semibold text-indigo-600">{pct}% done</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
        <div
          className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
