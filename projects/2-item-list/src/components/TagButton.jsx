export default function TagButton({ children, isActive = false, onClick }) {
  return (
    <li
      onClick={onClick}
      className={`px-4 py-2 rounded-full cursor-pointer font-medium ${isActive ? 'tag-button-active' : 'tag-button-default'}`}
    >
      <span>{children}</span>
    </li>
  );
}
