import { useState } from 'react';

import Header from './components/Header/Header';
import Controls from './components/Controls/Controls';

export default function App() {
  const [activeStatus, setActiveStatus] = useState('all');
  const [activePriority, setActivePriority] = useState('all');
  const [sortValue, setSortValue] = useState('newest');

  function handleStatusChange(statusValue) {
    setActiveStatus(statusValue);
  }

  function handlePriorityChange(priorityValue) {
    setActivePriority(priorityValue);
  }

  function handleSortChange(sortValue) {
    setSortValue(sortValue);
  }

  return (
    <div className="min-h-screen pb-8 bg-bg-page text-text-body">
      {/* App header */}
      <Header activeTasks={4} progress={20} />

      <main className="px-8 pt-8">
        {/* App shell (container) */}
        <div className="app-shell">
          {/* Controls bar */}
          <Controls
            onSearchChange={() => 0}
            activeStatus={activeStatus}
            onStatusChange={handleStatusChange}
            activePriority={activePriority}
            onPriorityChange={handlePriorityChange}
            sortValue={sortValue}
            onSortChange={handleSortChange}
            numberOfVisibleTasks={5}
            totalNumberOfTasks={5}
            handleToggleAll={() => 1}
            handleClearCompleted={() => 1}
          />

          {/* Task list */}
        </div>
      </main>
    </div>
  );
}
