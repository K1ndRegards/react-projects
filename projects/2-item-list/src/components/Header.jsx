import AppIcon from './icons/AppIcon.jsx';

export default function AppHeader() {
  return (
    <header className="flex flex-col">
      {/* Heading */}
      <h1 className="order-2 mt-4 text-text-heading text-4xl font-bold">
        Item List App
      </h1>

      {/* Icon and subtitle */}
      <div className="order-1 flex items-center text-accent">
        <div className="inline-block p-2 mr-3 bg-accent-bg-dark rounded-lg ">
          <AppIcon className="w-4 h-4" />
        </div>
        <span className="uppercase font-bold text-sm">Personal Workspace</span>
      </div>

      {/* Subheading */}
      <p className="order-3 mt-2 text-sm text-text-body">
        Filter items by search or dynamic tags
      </p>
    </header>
  );
}
