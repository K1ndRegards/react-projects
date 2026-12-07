import SearchIcon from './icons/SearchIcon';
import TagIcon from './icons/TagIcon';
import TagButton from './TagButton';

export default function Filter({ onInput }) {
  return (
    <div className="mt-6 p-5 bg-card-bg border border-border rounded-lg">
      {/* Input */}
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
          onInput={onInput}
          className="p-2 pl-10 w-full border border-border outline-none rounded-lg"
          id="filter"
          name="filter"
          placeholder="Search by title or description..."
        />
      </div>

      {/* Tag list */}
      <ul className="flex gap-2 mt-4">
        <li className="flex gap-2 items-center">
          <TagIcon className="w-4 h-4" />
          <span className="text-text-body font-medium">Tags</span>
        </li>
        {/* Tag buttons*/}
        <TagButton isActive={true}>All</TagButton>
        {/* Dynamic tag buttons */}
        <TagButton>React</TagButton>
        <TagButton>UI</TagButton>
        <TagButton>Reading</TagButton>
        <TagButton>Idea</TagButton>
      </ul>
    </div>
  );
}
