import DeleteIcon from './icons/DeleteIcon';
import Tag from './Tag';

export default function Item({ id, title, description, tag, onDelete }) {
  return (
    <li
      data-id={id}
      className="p-4 rounded-lg space-y-2 border border-border bg-card-bg"
    >
      <div className="flex justify-between">
        <h3 className="font-bold text-text-heading">{title}</h3>
        <button
          type="button"
          className="flex gap-2 items-center text-text-body text-sm font-medium cursor-pointer"
          onClick={onDelete}
        >
          <DeleteIcon className="w-3 h-3" />
          <span>Delete</span>
        </button>
      </div>
      <p className="text-[14px]">{description}</p>
      <Tag>{tag}</Tag>
    </li>
  );
}
