import CheckIcon from '../icons/CheckIcon';

const SIZE_STYLES = {
  md: {
    box: 'h-5 w-5 rounded-[6px]',
    icon: 'h-3.5 w-3.5',
    strokeWidth: '2.2',
  },
  sm: {
    box: 'h-4 w-4 rounded-[4px]',
    icon: 'h-2.5 w-2.5',
    strokeWidth: '2.2',
  },
};

export default function Checkbox({
  checked,
  onChange,
  size = 'md', // 'md' || 'sm
  ariaLabel,
}) {
  const styles = SIZE_STYLES[size] ?? SIZE_STYLES.md;

  return (
    <label className={`relative inline-flex items-center cursor-pointer`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        aria-label={ariaLabel}
        className="peer sr-only"
      />

      {/* Visual box */}
      <span
        className={`flex justify-center items-center border transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-accent/40 ${styles.box} 
        ${
          checked
            ? 'border-accent bg-accent text-white'
            : 'border-border-default bg-bg-surface hover:border-accent/60'
        }`}
      >
        {checked && <CheckIcon className={styles.icon} />}
      </span>
    </label>
  );
}
