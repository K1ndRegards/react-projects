import SearchIcon from './icons/SearchIcon';

export default function FilterQuery({ searchQuery, onChange }) {
  return (
    <div className="relative">
      <label
        htmlFor="filter"
        className="absolute top-1/2 left-3 -translate-y-1/2"
      >
        <span className="sr-only">Search items</span>
        <SearchIcon className="w-4 h-4" />
      </label>

      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onChange(e.target.value)}
        className="p-2 pl-10 w-full border border-border outline-none rounded-lg"
        id="filter"
        name="filter"
        placeholder="Search by title or description..."
      />
    </div>
  );
}
