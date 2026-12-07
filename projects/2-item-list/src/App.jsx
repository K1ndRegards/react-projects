import AppHeader from './components/Header';
import Filter from './components/Filter';
import Item from './components/Item';

export default function App() {
  return (
    <div className="min-h-screen flex px-8 py-12 bg-page-bg text-text-body">
      {/* Container */}
      <div className="max-w-7xl w-full mx-auto">
        {/* Wrapper */}
        <div className="flex flex-col">
          {/* App header */}
          <AppHeader></AppHeader>

          {/* Filter by text and tags */}
          <Filter></Filter>

          {/* Item panel (Item list and Add item form) */}
          <section className="mt-12">
            <header className="flex items-center gap-4">
              <h2 className="text-xl text-text-heading font-bold">
                Your items
              </h2>
              <span className="px-3 py-1 rounded-full bg-badge-bg text-filter-tag text-[12px] font-medium">
                {3} items
              </span>
            </header>

            {/* Item panel */}
            <div>
              {/* Item list */}
              <ul className="flex flex-col gap-3 mt-4">
                <Item
                  title="React component patterns"
                  description="Collect examples of compound components and reusable hooks."
                  tag="React"
                />

                <Item
                  title="React component patterns"
                  description="Collect examples of compound components and reusable hooks."
                  tag="React"
                />

                <Item
                  title="React component patterns"
                  description="Collect examples of compound components and reusable hooks."
                  tag="React"
                />
              </ul>

              {/* Add item form */}
              <div></div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
