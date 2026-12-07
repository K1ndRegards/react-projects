import Tag from './Tag';

export default function Item({ title, description, tag }) {
  return (
    <li className="p-4 rounded-lg space-y-2 border border-border bg-card-bg">
      <h3 className="font-bold text-text-heading">{title}</h3>
      <p className="text-[14px]">{description}</p>
      <Tag>{tag}</Tag>
    </li>
  );
}
