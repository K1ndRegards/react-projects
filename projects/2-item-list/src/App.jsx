import { useState, useEffect } from 'react';

import AppHeader from './components/Header';
import FilterByQuery from './components/FilterByQuery';
import FilterByTags from './components/FilterByTags';
import Item from './components/Item';
import AddItemForm from './components/AddItemForm';
import EmptyState from './components/EmptyState';

const STORAGE_KEY = 'item_list_app';
const INITIAL_ITEMS = [
  {
    id: 1,
    title: 'React component patterns',
    description: 'Collect examples of compound components and reusable hooks.',
    tag: 'React',
  },
  {
    id: 2,
    title: 'Dashboard UI inspiration',
    description: 'A few clean layouts to reference for the next design sprint.',
    tag: 'UI',
  },
  {
    id: 3,
    title: 'Read Atomic Habits',
    description:
      'Revisit the chapter on building systems instead of setting goals.',
    tag: 'Reading',
  },
  {
    id: 4,
    title: 'Weekend side project',
    description: 'Sketch out a tiny app for organizing everyday notes.',
    tag: 'Idea',
  },
];

function matchesSearchQuery(item, query) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return true;

  return (
    item.title.toLowerCase().includes(normalizedQuery) ||
    item.description.toLowerCase().includes(normalizedQuery)
  );
}

function matchesTags(item, tags) {
  if (tags.includes('All')) return true;
  return tags.includes(item.tag);
}

export default function App() {
  const [itemCards, setItemCards] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return INITIAL_ITEMS;

      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : INITIAL_ITEMS;
    } catch (error) {
      console.warn('Failed to load list items from localStorage:', error);
      return INITIAL_ITEMS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(itemCards));
    } catch (error) {
      console.warn('Failed to save list items to localStorage:', error);
    }
  }, [itemCards]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState(['All']);

  function removeItemHandler(id) {
    setItemCards((prev) => {
      const updatedItems = prev.filter((itemCard) => itemCard.id !== id);
      const remainingTags = new Set(updatedItems.map((item) => item.tag));

      setSelectedTags((prevTags) => {
        if (prevTags.includes('All')) return ['All'];

        const validTags = prevTags.filter((tag) => remainingTags.has(tag));
        return validTags.length > 0 ? validTags : ['All'];
      });

      return updatedItems;
    });
  }

  function searchChangeHandler(value) {
    setSearchQuery(value);
  }

  function tagClickHandler(tag) {
    if (tag === 'All') {
      setSelectedTags(['All']);
      return;
    }

    setSelectedTags((prev) => {
      const withoutAll = prev.filter((item) => item !== 'All');

      if (withoutAll.includes(tag)) {
        const next = withoutAll.filter((item) => item !== tag);
        return next.length > 0 ? next : ['All'];
      }

      return [...withoutAll, tag];
    });
  }

  function addItemHandler(item) {
    setItemCards((prev) => [...prev, item]);
  }

  let visibleContent;
  let filteredItems = [];

  // If there are no items -> render empty state
  if (itemCards.length === 0) {
    visibleContent = (
      <EmptyState
        title="No items"
        description="Use adjacent form to add a new item."
      />
    );
  } else {
    // Filter by search query
    filteredItems = itemCards.filter((itemCard) =>
      matchesSearchQuery(itemCard, searchQuery),
    );
    // Filter by tags
    filteredItems = filteredItems.filter((item) =>
      matchesTags(item, selectedTags),
    );

    // If there is content left -> render it
    if (filteredItems.length > 0) {
      visibleContent = filteredItems.map((itemCard) => {
        return (
          <Item
            key={itemCard.id}
            id={itemCard.id}
            title={itemCard.title}
            description={itemCard.description}
            tag={itemCard.tag}
            onDelete={() => removeItemHandler(itemCard.id)}
          />
        );
      });
      // If there are no matches -> render empty state
    } else {
      visibleContent = (
        <EmptyState
          title="No matches"
          description="Clear your search or select All to see your full list."
        />
      );
    }
  }

  return (
    <div className="min-h-screen flex px-8 py-12 bg-page-bg text-text-body">
      {/* Container */}
      <div className="max-w-7xl w-full mx-auto">
        {/* Wrapper */}
        <div className="flex flex-col">
          {/* App header */}
          <AppHeader></AppHeader>

          {/* Filter section */}
          <section className="mt-6 p-5 bg-card-bg border border-border rounded-lg">
            {/* Filter by text*/}
            <FilterByQuery
              searchQuery={searchQuery}
              onChange={searchChangeHandler}
            />
            {/* Filter by tags */}
            <FilterByTags
              selectedTags={selectedTags}
              onClick={tagClickHandler}
              tagList={Array.from(new Set(itemCards.map((item) => item.tag)))}
            />
          </section>

          {/* Item panel (Item list and Add item form) */}
          <section className="flex flex-col md:flex-row mt-12 gap-6">
            {/* Item list */}
            <div className="flex-1 min-w-0">
              <header className="flex items-center gap-4">
                <h2 className="text-xl text-text-heading font-bold">
                  Your items
                </h2>
                <span className="px-3 py-1 rounded-full bg-badge-bg text-filter-tag text-[12px] font-medium">
                  {filteredItems.length} items
                </span>
              </header>

              {/* Item list */}
              <ul className="flex flex-col gap-3 mt-4">{visibleContent}</ul>
            </div>

            {/* Add item form */}
            <div className="shrink-0 md:max-w-80 lg:max-w-100 w-full">
              <AddItemForm
                ids={itemCards.map((item) => item.id)}
                onAddItem={addItemHandler}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
