import NoMatchesIcon from './icons/NoMatchIcon';

export default function EmptyState({ title, description }) {
  return (
    <div className="p-5 mt-3 border border-dotted border-border rounded-lg">
      <div className="flex items-center gap-3">
        <NoMatchesIcon className="w-4 h-4 text-accent" />
        <h2 className="text-lg text-text-heading">{title}</h2>
      </div>
      <p className="mt-2 text-text-body text-sm">{description}</p>
    </div>
  );
}
