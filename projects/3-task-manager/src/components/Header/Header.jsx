import CheckIcon from '../icons/CheckIcon';

export default function Header({ activeTasks, progress }) {
  return (
    <header className="px-8 py-7 bg-bg-surface border-b border-border-default">
      <div className="app-shell">
        {/* wrapper */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between ">
          {/* Left side */}
          <div>
            <div className="flex gap-3 items-center">
              <div className="bg-accent p-3 rounded-xl">
                <CheckIcon className="w-4 h-4 text-white" />
              </div>
              <p className="uppercase tracking-widest text-accent font-bold">
                Taskflow
              </p>
            </div>

            <h1 className="my-2 text-3xl font-bold text-text-heading tracking-tight">
              Your task workspace
            </h1>

            <p>
              Plan tasks, track deadlines, and break down work into subtasks.
            </p>
          </div>

          {/* Right side */}
          <div className="flex gap-3 mt-4 md:mt-0">
            {/* Active tasks */}
            <div className="inline-block px-4 py-3 border border-border-default rounded-xl bg-surface-strong">
              {/* Title */}
              <p className="uppercase text-sm text-text-muted font-semibold tracking-wide">
                Remaining
              </p>

              {/* Active tasks */}
              <p className="mt-1 text-nowrap text-text-strong text-sm font-bold">
                {activeTasks} active task(s)
              </p>
            </div>

            {/* Progress */}
            <div className="flex flex-col justify-between px-4 py-3 min-w-45 border border-border-default rounded-xl bg-surface-strong">
              {/* Title */}
              <div className="flex justify-between">
                <p className="uppercase text-sm text-text-muted font-semibold tracking-wide">
                  Progress
                </p>

                <p className="text-sm text-accent font-bold">{progress}%</p>
              </div>

              {/* Progress bar */}
              <div className="w-full h-3 rounded-full bg-border-default overflow-hidden">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-accent transition-all duration-200 ease-in-out"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
