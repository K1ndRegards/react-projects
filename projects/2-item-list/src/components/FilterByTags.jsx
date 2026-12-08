import TagIcon from './icons/TagIcon';
import TagButton from './TagButton';

export default function FilterByTags({ selectedTags, onClick, tagList }) {
  return (
    <ul className="flex gap-2 mt-4">
      <li className="flex gap-2 items-center">
        <TagIcon className="w-4 h-4" />
        <span className="text-text-body font-medium">Tags</span>
      </li>
      {/* Tag buttons*/}
      <TagButton
        isActive={selectedTags.includes('All')}
        onClick={() => onClick('All')}
      >
        All
      </TagButton>
      {/* Dynamic tag buttons */}
      {tagList.map((tag) => (
        <TagButton
          key={tag}
          isActive={selectedTags.includes(tag)}
          onClick={() => onClick(tag)}
        >
          {tag}
        </TagButton>
      ))}
    </ul>
  );
}
