import { useState } from 'react';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import clsx from 'clsx';
import type { Todo } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

const PRIORITY_STYLES: Record<string, string> = {
  low: 'border-l-4 border-green-400',
  medium: 'border-l-4 border-yellow-400',
  high: 'border-l-4 border-red-400',
};

const PRIORITY_BADGE: Record<string, string> = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-red-100 text-red-700',
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  function handleSave() {
    onEdit(todo.id, draft);
    setEditing(false);
  }

  function handleCancel() {
    setDraft(todo.text);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  }

  return (
    <li
      className={clsx(
        'group flex items-center gap-3 bg-white rounded-xl shadow-sm px-4 py-3 transition-all hover:shadow-md',
        PRIORITY_STYLES[todo.priority]
      )}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={clsx(
          'shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors',
          todo.completed
            ? 'bg-indigo-500 border-indigo-500 text-white'
            : 'border-gray-300 hover:border-indigo-400'
        )}
        aria-label="toggle"
      >
        {todo.completed && <Check size={11} strokeWidth={3} />}
      </button>

      {/* Text or Edit Input */}
      {editing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 text-sm outline-none border-b-2 border-indigo-400 bg-transparent text-gray-800 py-0.5"
        />
      ) : (
        <span
          className={clsx(
            'flex-1 text-sm text-gray-800 break-words',
            todo.completed && 'line-through text-gray-400'
          )}
        >
          {todo.text}
        </span>
      )}

      {/* Priority badge */}
      {!editing && (
        <span
          className={clsx(
            'hidden sm:inline-flex shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold capitalize',
            PRIORITY_BADGE[todo.priority]
          )}
        >
          {todo.priority}
        </span>
      )}

      {/* Actions */}
      {editing ? (
        <div className="flex gap-1 shrink-0">
          <button
            onClick={handleSave}
            className="p-1.5 rounded-lg bg-indigo-100 text-indigo-600 hover:bg-indigo-200 transition-colors"
            aria-label="save"
          >
            <Check size={14} />
          </button>
          <button
            onClick={handleCancel}
            className="p-1.5 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors"
            aria-label="cancel"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => { setDraft(todo.text); setEditing(true); }}
            className="p-1.5 rounded-lg bg-gray-50 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
            aria-label="edit"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="p-1.5 rounded-lg bg-gray-50 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
            aria-label="delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </li>
  );
}
