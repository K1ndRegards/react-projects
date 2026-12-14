import SearchIcon from '../icons/SearchIcon';

import SortDropdown from './SortDropdown';

const STATUS_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

const PRIORITY_FILTERS = [
  { value: 'all', label: 'All priorities' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

export default function Controls({
  onSearchChange,
  activeStatus,
  onStatusChange,
  activePriority,
  onPriorityChange,
  sortValue,
  onSortChange,
  numberOfVisibleTasks,
  totalNumberOfTasks,
  handleToggleAll,
  handleClearCompleted,
}) {
  return (
    <section className="flex flex-col p-5 border border-border-default rounded-xl bg-bg-surface">
      {/* Main controls */}
      <div className="flex flex-col items-start gap-3 md:flex-row md:flex-wrap md:items-center">
        <div className="relative max-w-105 w-full">
          <input
            type="text"
            onChange={(e) => onSearchChange(e.target.value)}
            id="search"
            name="search"
            placeholder="Search tasks or subtasks..."
            className="max-w-105 w-full px-4 pl-10 py-2 border border-border-default rounded-lg outline-none placeholder:text-placeholder text-text-strong"
          />

          <label
            htmlFor="search"
            className="absolute top-[50%] -translate-y-1/2 left-3"
          >
            <SearchIcon className="w-4 h-4 text-placeholder" />
          </label>
        </div>

        {/* Status control buttons */}
        <div className="flex gap-0 md:mt-0 p-1 rounded-lg bg-[#f1f5f9]">
          {STATUS_FILTERS.map((item) => {
            return (
              <button
                type="button"
                key={item.value}
                className={`px-3 py-1 rounded-md font-medium text-sm cursor-pointer ${activeStatus === item.value ? 'status-button-active' : 'status-button-default'}`}
                onClick={() => onStatusChange(item.value)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Priority control buttons */}
        <div className="flex gap-1">
          {PRIORITY_FILTERS.map((item) => {
            return (
              <button
                type="button"
                key={item.value}
                className={`px-3 py-2 border border-border-default rounded-lg font-medium text-sm cursor-pointer ${activePriority === item.value ? 'priority-button-active' : 'priority-button-default'}`}
                onClick={() => onPriorityChange(item.value)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Sort dropdown */}
        <SortDropdown value={sortValue} onChange={onSortChange} />
      </div>

      {/* Separator */}
      <div className="w-full border-t border-border-default mt-4"></div>

      {/* Bottom filter content */}
      <div className="flex justify-between mt-4">
        <p>
          Showing{' '}
          <span className="text-dark font-bold">{numberOfVisibleTasks}</span> of{' '}
          {totalNumberOfTasks} tasks
        </p>

        <div className="flex items-center">
          <button
            type="button"
            onClick={handleToggleAll}
            className="font-medium cursor-pointer hover:text-text-strong"
          >
            Toggle all
          </button>
          <div className="border-r border-border-default mx-4 h-5"></div>
          <button
            type="button"
            onClick={handleClearCompleted}
            className="font-medium cursor-pointer hover:text-text-strong"
          >
            Clear completed
          </button>
        </div>
      </div>
    </section>
  );
}
