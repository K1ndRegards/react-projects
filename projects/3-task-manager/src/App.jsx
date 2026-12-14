import { useEffect, useState } from 'react';

import Header from './components/Header/Header';
import Controls from './components/Controls/Controls';
import Task from './components/Task/Task';
import AddTaskForm from './components/AddTaskForm/AddTaskForm';

const STORAGE_KEY = 'taskflow.tasks.v1';

const taskExamples = [
  {
    id: 'task-1',
    title: 'Finalize Q2 product roadmap',
    description:
      'Align priorities with product and engineering leads before the planning session.',
    completed: true,
    priority: 'high',
    dueDate: '2026-12-11',
    createdAt: 1733860000000,
    subtasks: [
      {
        id: 'subtask-1',
        title: 'Review customer feedback',
        completed: true,
      },
      {
        id: 'subtask-2',
        title: 'Confirm engineering estimates',
        completed: true,
      },
      {
        id: 'subtask-3',
        title: 'Prepare planning deck',
        completed: false,
      },
    ],
    isSubtasksOpen: true,
  },
  {
    id: 'task-2',
    title: 'Fix mobile navigation drawer spacing',
    description:
      'Check padding and scroll behavior on small viewports after the latest UI tweaks.',
    completed: false,
    priority: 'medium',
    dueDate: '2026-12-18',
    createdAt: 1733946400000,
    subtasks: [
      {
        id: 'subtask-1',
        title: 'Test on 375px screen width',
        completed: true,
      },
      {
        id: 'subtask-2',
        title: 'Verify focus ring on close button',
        completed: false,
      },
    ],
    isSubtasksOpen: false,
  },
  {
    id: 'task-3',
    title: 'Clean up unused CSS tokens',
    description: '',
    completed: false,
    priority: 'low',
    dueDate: null,
    createdAt: 1734032800000,
    subtasks: [],
    isSubtasksOpen: false,
  },
  {
    id: 'task-4',
    title: 'Audit API error responses for checkout',
    description:
      'Make sure validation and timeout messages map cleanly to human-readable states.',
    completed: false,
    priority: 'high',
    dueDate: '2026-12-09',
    createdAt: 1734119200000,
    subtasks: [
      {
        id: 'subtask-1',
        title: 'Check 400 and 422 payload shapes',
        completed: false,
      },
      {
        id: 'subtask-2',
        title: 'Add fallback copy for network errors',
        completed: false,
      },
      {
        id: 'subtask-3',
        title: 'Re-test retry flow',
        completed: false,
      },
    ],
    isSubtasksOpen: true,
  },
  {
    id: 'task-5',
    title: 'Update onboarding checklist copy',
    description:
      'Shorten step descriptions so first-time users can scan them in under a minute.',
    completed: true,
    priority: 'low',
    dueDate: '2026-12-15',
    createdAt: 1734205600000,
    subtasks: [
      {
        id: 'subtask-1',
        title: 'Draft shorter headings',
        completed: true,
      },
      {
        id: 'subtask-2',
        title: 'Get quick sign-off from design',
        completed: true,
      },
    ],
    isSubtasksOpen: false,
  },
];

function filterBySearchQuery(tasks, query) {
  const normalizedQuery = (query ?? '').trim().toLowerCase();

  if (!normalizedQuery) return tasks;

  return tasks.filter((task) => {
    const normalizedTitle = task.title.trim().toLowerCase();
    const matchesTitle = normalizedTitle.includes(normalizedQuery);

    const matchesSubtasks = task.subtasks?.some((subtask) => {
      const normalizedSubtaskTitle = subtask.title.trim().toLowerCase();

      return normalizedSubtaskTitle.includes(normalizedQuery);
    });

    return matchesTitle || Boolean(matchesSubtasks);
  });
}

function filterByActiveStatus(tasks, activeStatus) {
  if (activeStatus === 'active') {
    return tasks.filter((task) => !task.completed);
  }

  if (activeStatus === 'completed') {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

function filterByActivePriority(tasks, activePriority) {
  if (['low', 'medium', 'high'].includes(activePriority)) {
    return tasks.filter((task) => task.priority === activePriority);
  }

  return tasks;
}

const PRIORITY_WEIGHT = {
  high: 3,
  medium: 2,
  low: 1,
};

function sortTasks(tasks, sortBy) {
  const copy = [...tasks];

  switch (sortBy) {
    case 'newest':
      return copy.sort((a, b) => b.createdAt - a.createdAt);

    case 'oldest':
      return copy.sort((a, b) => a.createdAt - b.createdAt);

    case 'dueDate':
      return copy.sort((a, b) => {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        return a.dueDate.localeCompare(b.dueDate);
      });

    case 'priority':
      return copy.sort(
        (a, b) =>
          (PRIORITY_WEIGHT[b.priority] ?? 0) -
          (PRIORITY_WEIGHT[a.priority] ?? 0),
      );

    default:
      return copy;
  }
}

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return taskExamples;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : taskExamples;
    } catch (error) {
      console.error('Failed to load tasks from localStorage:', error);
      return taskExamples;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Failed to save tasks to localStorage:', error);
    }
  }, [tasks]);

  const [searchQuery, setSearchQuery] = useState('');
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

  function handleToggleTask(taskId) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function handleToggleSubtask(taskId, subtaskId) {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id !== taskId) return task;

        return {
          ...task,
          subtasks: task.subtasks.map((subtask) =>
            subtask.id === subtaskId
              ? { ...subtask, completed: !subtask.completed }
              : subtask,
          ),
        };
      }),
    );
  }

  function handleSubtaskMenu(taskId) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? { ...task, isSubtasksOpen: !task.isSubtasksOpen }
          : task,
      ),
    );
  }

  function handleSubtaskDelete(taskId, subtaskId) {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id !== taskId) return task;

        return {
          ...task,
          subtasks: task.subtasks.filter((subtask) => subtask.id !== subtaskId),
        };
      }),
    );
  }

  function getUniqueSubtaskId(taskId) {
    const task = tasks.find((tsk) => tsk.id === taskId);

    if (!task)
      throw new Error(
        `Failed to generate unique subtask id: couldn't find specified task by given id (${taskId})`,
      );

    const occupiedIds = new Set(task.subtasks.map((subtasks) => subtasks.id));

    let i = 1;
    while (occupiedIds.has(`subtask-${i}`)) {
      i++;
    }

    return `subtask-${i}`;
  }

  function handleSubtaskAdd(taskId, subtaskTitle) {
    const trimmedTitle = subtaskTitle.trim();

    if (!trimmedTitle) return;

    const newSubtask = {
      id: getUniqueSubtaskId(taskId),
      title: trimmedTitle,
      completed: false,
    };

    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id !== taskId) return task;

        return {
          ...task,
          subtasks: [...task.subtasks, newSubtask],
        };
      }),
    );
  }

  function handleTaskSubmit(task) {
    setTasks((prev) => [...prev, task]);
  }

  function handleTaskDelete(taskId) {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  }

  function handleToggleTasks() {
    setTasks((prevTasks) => {
      const hasActiveTask = prevTasks.some((task) => !task.completed);

      return prevTasks.map((task) => ({
        ...task,
        completed: hasActiveTask,
      }));
    });
  }

  function handleClearCompleted() {
    setTasks((prevTasks) => prevTasks.filter((task) => !task.completed));
  }

  const activeTasks = tasks.filter((task) => !task.completed).length;
  const totalTasks = tasks.length;
  let progress = 0;
  if (totalTasks > 0) {
    progress = Math.floor(((totalTasks - activeTasks) / totalTasks) * 100);
  }

  let visibleTasks = tasks;
  visibleTasks = filterBySearchQuery(visibleTasks, searchQuery);
  visibleTasks = filterByActiveStatus(visibleTasks, activeStatus);
  visibleTasks = filterByActivePriority(visibleTasks, activePriority);
  visibleTasks = sortTasks(visibleTasks, sortValue);

  return (
    <div className="min-h-screen pb-8 bg-bg-page text-text-body">
      {/* App header */}
      <Header activeTasks={activeTasks} progress={progress} />

      <main className="px-8 pt-8">
        {/* App shell (container) */}
        <div className="app-shell">
          {/* Controls bar */}
          <Controls
            onSearchChange={setSearchQuery}
            activeStatus={activeStatus}
            onStatusChange={handleStatusChange}
            activePriority={activePriority}
            onPriorityChange={handlePriorityChange}
            sortValue={sortValue}
            onSortChange={handleSortChange}
            numberOfVisibleTasks={visibleTasks.length}
            totalNumberOfTasks={totalTasks}
            handleToggleAll={handleToggleTasks}
            handleClearCompleted={handleClearCompleted}
          />

          <div className="flex flex-col lg:flex-row gap-6 mt-8 items-start">
            {/* Task list */}
            <ul className="flex flex-col lg:max-w-195 w-full gap-3">
              {visibleTasks.map((task) => {
                return (
                  <Task
                    {...task}
                    key={task.id}
                    onTaskToggle={() => handleToggleTask(task.id)}
                    onTaskDelete={handleTaskDelete}
                    onSubtaskToggle={handleToggleSubtask}
                    onSubtaskDelete={handleSubtaskDelete}
                    onSubtaskAdd={handleSubtaskAdd}
                    onSubtaskMenuClick={() => handleSubtaskMenu(task.id)}
                  />
                );
              })}
            </ul>

            {/* Add task form */}
            <AddTaskForm
              occupiedIds={tasks.map((task) => task.id)}
              onAddTask={handleTaskSubmit}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
