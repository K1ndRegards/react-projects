const PRIORITY_OPTIONS = [
  {
    value: 'low',
    label: 'Low',
    activeClasses:
      'peer-checked:border-badge-low-border peer-checked:bg-badge-low-bg peer-checked:text-badge-low-text',
  },
  {
    value: 'medium',
    label: 'Medium',
    activeClasses:
      'peer-checked:border-badge-medium-border peer-checked:bg-badge-medium-bg peer-checked:text-badge-medium-text',
  },
  {
    value: 'high',
    label: 'High',
    activeClasses:
      'peer-checked:border-badge-high-border peer-checked:bg-badge-high-bg peer-checked:text-badge-high-text',
  },
];

export default function PrioritySelector({ value, onChange }) {
  return (
    <fieldset className="w-full">
      <legend className="mb-2 block text-sm font-semibold text-text-body">
        Priority
      </legend>

      <div className="grid grid-cols-3 gap-2.5">
        {PRIORITY_OPTIONS.map((option) => (
          <label key={option.value} className="cursor-pointer select-none">
            <input
              type="radio"
              name="priority"
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange(e.target.value)}
              className="peer sr-only"
            />

            <span
              className={`flex w-full justify-center items-center py-2 rounded-lg border border-border-default bg-bg-surface text-sm font-medium text-text-body transition duration-150 peer-focus-visible:ring-4 peer-focus-visible:ring-accent/15 ${option.activeClasses}`}
            >
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
