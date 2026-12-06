export default function TabButton({ children, onClick, isActive = false }) {
  return (
    <li>
      <button
        type="button"
        className={`tab-button ${isActive ? 'active-tab' : 'default-tab'}`}
        onClick={onClick}
      >
        {children}
      </button>
    </li>
  );
}
