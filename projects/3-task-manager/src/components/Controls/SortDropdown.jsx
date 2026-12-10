import { useEffect, useRef, useState } from 'react';

import ChevronIcon from '../icons/ChevronIcon';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'dueDate', label: 'Due date' },
  { value: 'priority', label: 'Priority' },
];

export default function SortDropdown({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption =
    SORT_OPTIONS.find((opt) => opt.value === value) ?? SORT_OPTIONS[0];

  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="relative flex px-3 py-1 w-35 border border-border-default rounded-lg cursor-pointer text-dark font-medium"
      >
        <span>{selectedOption.label}</span>
        <span className="absolute top-1/2 -translate-y-1/2 right-2">
          <ChevronIcon
            className={`w-2 h-2 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
          />
        </span>
      </button>

      {isOpen && (
        <ul
          role="listbox"
          className="absolute right-0 mt-1.5 w-35 rounded-xl border border-border-default bg-bg-surface shadow-md z-20 overflow-hidden"
        >
          {SORT_OPTIONS.map((option) => {
            const isSelected = option.value === value;
            return (
              <li key={option.value}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left text-sm cursor-pointer hover:bg-surface-strong ${isSelected ? 'font-semibold text-text-strong' : 'text-text-body'}`}
                >
                  {option.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
