import { useState } from 'react';

import DeleteIcon from '../icons/DeleteIcon';
import AddIcon from '../icons/AddIcon';

import PrioritySelector from './PrioritySelector';
import DueDateInput from './DueDateInput';

function getUniqueTaskId(occupiedIds) {
  occupiedIds = new Set(occupiedIds);

  let i = 0;
  while (occupiedIds.has(`task-${i}`)) {
    i++;
  }

  return `task-${i}`;
}

export default function AddTaskForm({ occupiedIds, onAddTask }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState(null);
  const [subtaskTitle, setSubtaskTitle] = useState('');
  const [subtasks, setSubtasks] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();

    const newTask = {
      id: getUniqueTaskId(occupiedIds),
      title,
      description,
      completed: false,
      priority,
      dueDate,
      createdAt: Date.now(),
      subtasks,
      isSubtasksOpen: subtasks.length > 0,
    };

    onAddTask(newTask);

    setTitle('');
    setDescription('');
    setDueDate(null);
    setSubtasks([]);
  }

  function getUniqueSubtaskId() {
    const occupiedIds = new Set(subtasks.map((subtask) => subtask.id));

    let i = 1;
    while (occupiedIds.has(`subtask-${i}`)) {
      i++;
    }

    return `subtask-${i}`;
  }

  function removeSubtask(id) {
    setSubtasks((prevSubtasks) =>
      prevSubtasks.filter((subtask) => subtask.id !== id),
    );
  }

  function addSubtask(title) {
    setSubtasks((prevSubtasks) => [
      ...prevSubtasks,
      { id: getUniqueSubtaskId(), title, completed: false },
    ]);
  }

  function handleAddSubtask() {
    if (!subtaskTitle.trim()) return;
    addSubtask(subtaskTitle);
    setSubtaskTitle('');
  }

  return (
    <form
      action="#"
      className="flex-1 lg:sticky lg:top-0 w-full min-w-95 p-6 rounded-xl bg-bg-surface border border-border-default"
      onSubmit={handleSubmit}
    >
      <header>
        <span className="text-accent tracking-widest uppercase text-sm font-bold">
          Create
        </span>
        <h2 className="text-xl text-text-heading font-semibold mt-3">
          New task
        </h2>
        <p className="text-text-body text-sm mt-1">
          Add comprehensive details for the task.
        </p>
      </header>

      <div className="flex flex-col gap-4 py-6">
        {/* Title form group */}
        <div className="flex flex-col gap-1">
          <label htmlFor="task-title-input" className="font-semibold text-sm">
            Title <span className="text-red-500 font-bold">*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            name="task-title-input"
            id="task-title-input"
            placeholder="What needs to be done?"
            className="px-4 py-2 w-full border border-border-default rounded-lg bg-bg-surface outline-none text-sm text-text-strong placeholder:text-text-muted transition-[border-color,box-shadow] duration-150 focus:border-accent-light focus:ring-4 focus:ring-accent-light/15"
            required
          />
        </div>

        {/* Notes (description) form group */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="task-description-input"
            className="font-semibold text-sm"
          >
            Notes{' '}
            <span className="text-text-muted font-medium">(optional)</span>
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            name="task-description-input"
            id="task-description-input"
            placeholder="Add context or a short description..."
            className="resize-none px-4 py-2 h-20 w-full border border-border-default rounded-lg bg-bg-surface outline-none text-sm text-text-strong placeholder:text-text-muted transition-[border-color,box-shadow] duration-150 focus:border-accent-light focus:ring-4 focus:ring-accent-light/15"
          ></textarea>
        </div>

        {/* Priority form group */}
        <div>
          <PrioritySelector value={priority} onChange={setPriority} />
        </div>

        {/* Due date from group */}
        <div>
          <DueDateInput value={dueDate} onChange={setDueDate} />
        </div>

        {/* Initial subtasks */}
        <div className="flex flex-col gap-3">
          <label htmlFor="subtask-input" className="font-semibold text-sm">
            Initial subtasks{' '}
            <span className="text-text-muted font-medium">(optional)</span>
          </label>

          {/* Subtasks list */}
          <ul className="flex flex-col gap-1">
            {subtasks.map((subtask) => {
              return (
                <li
                  key={subtask.id}
                  className="flex items-center gap-3 px-3 py-2 w-full bg-surface-strong rounded-lg"
                >
                  <div className="w-2 aspect-square bg-accent-light/80 rounded-full"></div>
                  <h4 className="text-text-strong">{subtask.title}</h4>
                  <div
                    className="ml-auto"
                    onClick={() => removeSubtask(subtask.id)}
                  >
                    <DeleteIcon className="w-3 h-3  cursor-pointer hover:text-badge-high-text" />
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Subtask input */}
          <div className="flex gap-2">
            <label htmlFor="subtask-input" className="sr-only">
              Add a subtask...
            </label>
            <input
              type="text"
              value={subtaskTitle}
              onChange={(event) => setSubtaskTitle(event.target.value)}
              name="subtask-input"
              id="subtask-input"
              placeholder="Add a step..."
              aria-label="Add a subtask"
              className="px-4 py-2 w-full border border-border-default rounded-lg bg-bg-surface outline-none text-sm text-text-strong placeholder:text-text-muted transition-[border-color,box-shadow] duration-150 focus:border-accent-light focus:ring-4 focus:ring-accent-light/15"
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  handleAddSubtask();
                }
              }}
            />
            <button
              type="button"
              aria-label="Add subtask"
              className="px-3 py-2 bg-bg-surface border border-border-default rounded-lg cursor-pointer transition-transform duration-150 active:scale-90"
              onClick={handleAddSubtask}
            >
              <AddIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="flex justify-center items-center gap-3 py-3 w-full rounded-lg bg-accent text-white cursor-pointer active:scale-95 transition-transform duration-150"
      >
        <AddIcon className="w-4 h-4" />
        <span className="font-medium">Add task</span>
      </button>
    </form>
  );
}
