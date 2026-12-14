import DeleteIcon from '../icons/DeleteIcon';
import DateIcon from '../icons/DateIcon';
import ListIcon from '../icons/ListIcon';
import ChevronIcon from '../icons/ChevronIcon';

import Checkbox from './Checkbox';
import SubtaskForm from './SubtaskForm';

function capitalize(text) {
  return text[0].toUpperCase() + text.slice(1).toLowerCase();
}

function parseLocalDate(dateString) {
  if (!dateString) return null;

  const [year, month, day] = dateString.split('-').map(Number);

  return new Date(year, month - 1, day);
}

function getStartOfToday() {
  const now = new Date();

  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function isTaskOverdue(dueDate, isCompleted) {
  if (!dueDate || isCompleted) return false;

  const due = parseLocalDate(dueDate);
  const today = getStartOfToday();

  return due.getTime() < today.getTime();
}

function formatDueDate(dateString) {
  if (!dateString) return '';

  const date = parseLocalDate(dateString);

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export default function Task({
  id,
  title,
  description,
  completed,
  priority,
  dueDate,
  subtasks,
  isSubtasksOpen,
  onTaskToggle,
  onTaskDelete,
  onSubtaskToggle,
  onSubtaskMenuClick,
  onSubtaskDelete,
  onSubtaskAdd,
}) {
  const isOverdue = isTaskOverdue(dueDate, completed);
  const dueDateText = formatDueDate(dueDate);

  const subtasksCompleted = subtasks.filter((task) => task.completed).length;
  const totalSubtasks = subtasks.length;

  let percentCompleted = 0;
  if (totalSubtasks !== 0) {
    percentCompleted = Math.floor((subtasksCompleted / totalSubtasks) * 100);
  }

  return (
    <li
      className={`bg-bg-surface border rounded-xl overflow-hidden ${isOverdue ? 'border-badge-high-border' : 'border-border-default'}`}
    >
      {/* Task header */}
      <header
        className={`relative flex gap-3 p-5 ${isSubtasksOpen ? 'border-b border-border-default' : undefined}`}
      >
        {/* Custom checkbox */}
        <div className="mt-1">
          <Checkbox
            checked={completed}
            onChange={onTaskToggle}
            className="w-4 h-4"
          />
        </div>

        {/* Main task header content */}
        <div>
          {/* Task heading */}
          <h2
            className={`font-semibold text-lg ${completed ? 'text-text-muted line-through' : 'text-text-heading'}`}
          >
            {title}
          </h2>

          {/* Task notes/description */}
          <p className="mt-1 text-sm text-text-body">{description}</p>

          {/* Badges and subtasks toggle */}
          <div className="flex gap-3 mt-3">
            {/* Priority badge */}
            <p
              className={`px-2.5 py-1 border rounded-full text-xs font-bold ${priority === 'low' ? 'badge-low' : priority === 'medium' ? 'badge-medium' : 'badge-high'}`}
            >
              {capitalize(priority)}
            </p>

            {/* Due date badge */}
            {dueDate && (
              <p
                className={`flex gap-2 px-2.5 py-1 border rounded-full text-xs font-bold ${isOverdue ? 'badge-high' : 'badge-default'}`}
              >
                {' '}
                {<DateIcon className="w-4 h-4" />}
                {isOverdue ? 'Overdue · ' : ''}
                {dueDateText}
              </p>
            )}

            {/* Subtasks toggle */}
            <p
              className="flex items-center gap-1 text-[11px] font-semibold cursor-pointer"
              onClick={onSubtaskMenuClick}
            >
              <ListIcon className="w-4 h-4" />
              {`${subtasksCompleted}/${totalSubtasks} subtasks`}
              <ChevronIcon
                className={`w-2 h-2 ml-2 ${isSubtasksOpen ? 'rotate-180' : 'rotate-0'}`}
              />
            </p>
          </div>
        </div>

        {/* Delete button */}
        <div className="absolute top-3 right-3 flex gap-0 text-text-muted">
          <button
            type="button"
            className="p-3 rounded-lg cursor-pointer hover:text-badge-high-text hover:bg-badge-high-bg transition duration-200"
            onClick={() => onTaskDelete(id)}
          >
            <DeleteIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Subtasks menu */}
      {isSubtasksOpen && (
        <div className="pl-12 pr-5 py-4 bg-surface-strong">
          {/* Subtask progress bar */}
          <div
            className={`w-full h-2 mb-4 rounded-full overflow-hidden bg-border-default ${totalSubtasks === 0 ? 'hidden' : undefined}`}
          >
            <div
              style={{ width: `${percentCompleted}%` }}
              className="h-full bg-accent-light transition-all duration-200 ease-in-out"
            ></div>
          </div>

          {/* Subtask list */}
          <ul
            className={`py-4 space-y-4 ${totalSubtasks === 0 ? 'hidden' : undefined}`}
          >
            {subtasks.map((subtask) => {
              return (
                <li key={subtask.id} className="flex gap-3">
                  <Checkbox
                    checked={subtask.completed}
                    onChange={() => onSubtaskToggle(id, subtask.id)}
                    size="sm"
                  />
                  <h3
                    className={`text-sm ${subtask.completed ? 'text-text-muted line-through' : 'text-text-strong'}`}
                  >
                    {subtask.title}
                  </h3>
                  <button
                    type="button"
                    aria-label="Delete subtask"
                    className="ml-auto p-1 opacity-0 hover:opacity-100 transition duration-200 text-badge-high-text rounded-lg bg-badge-high-bg cursor-pointer"
                    onClick={() => onSubtaskDelete(id, subtask.id)}
                  >
                    <DeleteIcon className="w-3 h-3" />
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Subtask input */}
          <SubtaskForm onSubmit={(title) => onSubtaskAdd(id, title)} />
        </div>
      )}
    </li>
  );
}
