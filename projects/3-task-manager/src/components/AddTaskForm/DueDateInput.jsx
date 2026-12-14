import { useRef } from 'react';

import DateIcon from '../icons/DateIcon';

export default function DueDateInput({ value, onChange }) {
  const inputRef = useRef(null);

  function handleOpenPicker() {
    if (inputRef.current?.showPicker) {
      inputRef.current.showPicker();
    } else {
      inputRef.current?.focus();
    }
  }

  return (
    <div className="w-full">
      <label
        htmlFor="task-due-date-input"
        className="mb-2 block text-sm font-semibold text-text-body"
      >
        Due date <span className="font-medium text-text-muted">(optional)</span>
      </label>

      <div className="relative flex items-center">
        <input
          ref={inputRef}
          id="task-due-date-input"
          type="date"
          value={value ?? ''}
          onChange={(event) =>
            onChange(event.target.value ? event.target.value : null)
          }
          className="py-4 w-full rounded-lg border border-border-default bg-bg-surface pl-4 pr-11 text-sm text-text-body transition duration-150 focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15 [&::-webkit-calendar-picker-indicator]:opacity-0
            [&::-webkit-calendar-picker-indicator]:cursor-pointer"
        />

        <button
          type="button"
          onClick={handleOpenPicker}
          aria-label="Open calendar"
          className="absolute right-3.5 flex justify-center items-center rounded-lg text-heading transition-color hover:text-accent"
        >
          <DateIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
