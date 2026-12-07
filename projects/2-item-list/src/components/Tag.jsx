import TagIcon from './icons/TagIcon';

export default function Tag({ children }) {
  return (
    <span className="inline-block rounded-lg text-accent bg-accent-bg font-bold text-sm">
      <div className="flex gap-2 px-2 py-1 items-center">
        <TagIcon className="w-3 h-3" /> {children}
      </div>
    </span>
  );
}
