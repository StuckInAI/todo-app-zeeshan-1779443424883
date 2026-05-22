import { useState } from 'react';
import { Plus } from 'lucide-react';
import clsx from 'clsx';
import type { Priority } from '@/types';

type AddTodoFormProps = {
  onAdd: (text: string, priority: Priority) => void;
};

const PRIORITIES: { label: string; value: Priority; color: string }[] = [
  { label: 'Low', value: 'low', color: 'bg-green-100 text-green-700 border-green-300' },
  { label: 'Med', value: 'medium', color: 'bg-yellow-100 text-yellow-700 border-yellow-300' },
  { label: 'High', value: 'high', color: 'bg-red-100 text-red-700 border-red-300' },
];

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority);
    setText('');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 bg-white rounded-2xl shadow-md p-4 border border-gray-100"
    >
      <input
        type="text"
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
        placeholder="Add a new task…"
        className="flex-1 outline-none text-gray-800 placeholder-gray-400 text-sm bg-transparent"
      />
      <div className="flex gap-2 items-center">
        {PRIORITIES.map((p) => (
          <button
            key={p.value}
            type="button"
            onClick={() => setPriority(p.value)}
            className={clsx(
              'px-3 py-1 rounded-full text-xs font-semibold border transition-all',
              p.color,
              priority === p.value ? 'ring-2 ring-offset-1 ring-indigo-400 scale-105' : 'opacity-60'
            )}
          >
            {p.label}
          </button>
        ))}
        <button
          type="submit"
          className="ml-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-4 py-2 flex items-center gap-1 text-sm font-semibold transition-colors"
        >
          <Plus size={16} />
          Add
        </button>
      </div>
    </form>
  );
}
