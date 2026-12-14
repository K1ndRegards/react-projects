import { useState } from 'react';

import AddIcon from '../icons/AddIcon';

export default function SubtaskForm({ onSubmit }) {
  const [title, setTitle] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const trimmed = title.trim();
    if (!trimmed) return;

    onSubmit(trimmed);
    setTitle('');
  }

  return (
    <form action="#" className="flex gap-3 mt-1" onSubmit={handleSubmit}>
      <label htmlFor="subtask-menu-input" className="sr-only">
        Add a subtask...
      </label>
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        name="subtask-menu-input"
        id="subtask-menu-input"
        placeholder="Add a subtask..."
        aria-label="Add a subtask"
        className="px-4 py-2 w-full border border-border-default rounded-lg bg-bg-surface outline-none text-sm text-text-strong placeholder:text-text-muted transition-[border-color,box-shadow] duration-150 focus:border-accent-light focus:ring-4 focus:ring-accent-light/15"
        required
      />
      <button
        type="submit"
        aria-label="Add subtask"
        className="px-3 py-2 bg-bg-surface border border-border-default rounded-lg cursor-pointer transition-transform duration-150 active:scale-90"
      >
        <AddIcon className="w-4 h-4" />
      </button>
    </form>
  );
}
