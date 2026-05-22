import clsx from 'clsx';
import { Search, Trash2 } from 'lucide-react';
import type { Filter } from '@/types';

type FilterBarProps = {
  filter: Filter;
  setFilter: (f: Filter) => void;
  search: string;
  setSearch: (s: string) => void;
  onClearCompleted: () => void;
  completedCount: number;
};

const TABS: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function FilterBar({
  filter,
  setFilter,
  search,
  setSearch,
  onClearCompleted,
  completedCount,
}: FilterBarProps) {
  return (
    <div className="mb-4 flex flex-col sm:flex-row gap-3">
      {/* Search */}
      <div className="flex-1 flex items-center gap-2 bg-white rounded-xl shadow-sm border border-gray-100 px-3 py-2">
        <Search size={15} className="text-gray-400 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          placeholder="Search tasks…"
          className="flex-1 text-sm outline-none bg-transparent text-gray-700 placeholder-gray-400"
        />
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-white rounded-xl shadow-sm border border-gray-100 p-1">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={clsx(
              'px-3 py-1 rounded-lg text-xs font-semibold transition-colors',
              filter === tab.value
                ? 'bg-indigo-600 text-white'
                : 'text-gray-500 hover:text-indigo-600'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Clear completed */}
      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="flex items-center gap-1 px-3 py-2 bg-red-50 hover:bg-red-100 text-red-500 text-xs font-semibold rounded-xl border border-red-100 transition-colors"
        >
          <Trash2 size={13} />
          Clear {completedCount}
        </button>
      )}
    </div>
  );
}
