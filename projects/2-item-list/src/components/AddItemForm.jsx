import { useState } from 'react';

import AddIcon from './icons/AddIcon';

function getUniqueId(ids) {
  const occupiedIds = new Set(ids);
  let i = 1;
  while (occupiedIds.has(i)) {
    i++;
  }

  return i;
}

export default function AddItemForm({ ids, onAddItem }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tag, setTag] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    onAddItem({
      id: getUniqueId(ids),
      title: trimmedTitle,
      description: description.trim(),
      tag: tag.trim() || 'Idea',
    });

    setTitle('');
    setDescription('');
    setTag('');
  }

  return (
    <form
      action="#"
      onSubmit={handleSubmit}
      className="p-5 bg-card-bg border border-border rounded-lg"
    >
      <header>
        <div className="flex gap-3 items-center">
          <div className="p-2 bg-accent-bg rounded-lg">
            <AddIcon className="w-4 h-4 text-accent" />
          </div>
          <h2 className="text-lg font-bold text-text-heading">Add an item</h2>
        </div>
        <p className="mt-3 text-text-body text-sm">
          Give your item a title, description, and tag.
        </p>
      </header>

      {/* Inputs */}
      <div className="flex flex-col gap-4 mt-6">
        {/* Title form group */}
        <div>
          <label htmlFor="title" className="text-text-heading">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            id="title"
            name="title"
            placeholder="e.g. Design system notes"
            maxLength={16}
            required
            className="p-3 mt-2 w-full border border-border rounded-lg outline-none text-text-heading placeholder:text-text-input"
          />
        </div>

        {/* Description form group */}
        <div>
          <label htmlFor="description" className="text-text-heading">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            name="description"
            id="description"
            placeholder="What's it about?"
            maxLength={128}
            className="p-3 mt-2 h-20 w-full resize-none border border-border rounded-lg outline-none text-text-heading placeholder:text-text-input"
          ></textarea>
        </div>

        {/* Tag form group */}
        <div>
          <label htmlFor="tagName" className="text-text-heading">
            Tag
          </label>
          <input
            type="text"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            id="tagName"
            name="tagName"
            placeholder="e.g. UI"
            maxLength={16}
            className="p-3 mt-2 w-full border border-border rounded-lg outline-none text-text-heading placeholder:text-text-input"
          />
        </div>

        {/* Add item button */}
        <button
          type="submit"
          className="flex justify-center items-center gap-3 p-4 mt-2 rounded-lg bg-accent-light hover:bg-accent cursor-pointer text-white font-medium"
        >
          <AddIcon className="w-4 h-4" />
          <span>Add item</span>
        </button>
      </div>
    </form>
  );
}
