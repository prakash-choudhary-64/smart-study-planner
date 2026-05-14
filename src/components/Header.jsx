import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Bell,
  Settings,
  AlertTriangle,
  Clock3,
  Trash2,
  Timer,
} from "lucide-react";

export default function Header({ tasks, onClearTasks }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const headerActionsRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        headerActionsRef.current &&
        !headerActionsRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
        setShowSettings(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function getDeadlineEndTime(deadline) {
    const deadlineDate = new Date(deadline);
    deadlineDate.setHours(23, 59, 59, 999);
    return deadlineDate;
  }

  function isOverdue(task) {
    const now = new Date();
    const deadlineEndTime = getDeadlineEndTime(task.deadline);

    return deadlineEndTime < now;
  }

  function isDueSoon(task) {
    const now = new Date();
    const deadlineEndTime = getDeadlineEndTime(task.deadline);

    const timeLeft = deadlineEndTime - now;
    const oneDay = 24 * 60 * 60 * 1000;

    return timeLeft > 0 && timeLeft <= oneDay;
  }

  function getDeadlineStatus(task) {
    const now = new Date();
    const deadlineEndTime = getDeadlineEndTime(task.deadline);

    const timeLeft = deadlineEndTime - now;

    if (timeLeft < 0) {
      const overdueHours = Math.ceil(Math.abs(timeLeft) / (1000 * 60 * 60));

      if (overdueHours <= 1) {
        return "Overdue by less than 1 hour";
      }

      return `Overdue by ${overdueHours} hours`;
    }

    const hoursLeft = Math.ceil(timeLeft / (1000 * 60 * 60));

    if (hoursLeft <= 1) {
      return "Less than 1 hour left";
    }

    return `${hoursLeft} hours left`;
  }

  const highPriorityPendingTasks = tasks.filter(
    (task) => task.priority === "High" && !task.completed
  );

  const overdueNonHighPendingTasks = tasks.filter(
    (task) => task.priority !== "High" && !task.completed && isOverdue(task)
  );

  const dueSoonNonHighPendingTasks = tasks.filter(
    (task) => task.priority !== "High" && !task.completed && isDueSoon(task)
  );

  const notificationCount =
    highPriorityPendingTasks.length +
    overdueNonHighPendingTasks.length +
    dueSoonNonHighPendingTasks.length;

  function handleNotificationClick() {
    setShowNotifications(!showNotifications);
    setShowSettings(false);
  }

  function handleSettingsClick() {
    setShowSettings(!showSettings);
    setShowNotifications(false);
  }

  return (
    <header className="relative flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 px-5 py-4 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-400 text-slate-950">
          <BookOpen size={22} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide">
            Smart Study Planner
          </h1>
          <p className="text-sm text-slate-400">
            Your focused academic dashboard
          </p>
        </div>
      </div>

     

      <div ref={headerActionsRef} className="relative flex items-center gap-3">
        <button
          onClick={handleNotificationClick}
          className="relative rounded-xl border border-slate-700 p-2 text-slate-300 transition hover:bg-slate-800"
          aria-label="Open notifications"
        >
          <Bell size={18} />

          {notificationCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-400 px-1 text-[10px] font-bold text-slate-950">
              {notificationCount}
            </span>
          )}
        </button>

        <button
          onClick={handleSettingsClick}
          className="rounded-xl border border-slate-700 p-2 text-slate-300 transition hover:bg-slate-800"
          aria-label="Open settings"
        >
          <Settings size={18} />
        </button>

        {showNotifications && (
          <div className="absolute right-0 top-14 z-50 max-h-[420px] w-[90vw] max-w-sm overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-2xl shadow-black/40">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-bold text-slate-100">Notifications</h3>

              <span className="rounded-full bg-indigo-400/10 px-2 py-1 text-xs font-semibold text-indigo-300">
                {notificationCount} alert{notificationCount !== 1 ? "s" : ""}
              </span>
            </div>

            {notificationCount === 0 ? (
              <div className="rounded-xl border border-slate-700 bg-slate-950/70 p-4">
                <p className="text-sm font-medium text-slate-200">
                  No urgent notifications
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-400">
                  High priority pending tasks, overdue tasks, and tasks with
                  less than 24 hours available will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {highPriorityPendingTasks.length > 0 && (
                  <div className="rounded-xl border border-rose-400/20 bg-rose-400/10 p-3">
                    <div className="mb-2 flex items-center gap-2">
                      <AlertTriangle size={17} className="text-rose-300" />
                      <p className="text-sm font-bold text-rose-300">
                        High Priority Pending
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {highPriorityPendingTasks.slice(0, 4).map((task) => (
                        <li key={task.id} className="text-sm text-slate-300">
                          <span className="font-medium">{task.title}</span>
                          <p className="text-xs text-slate-500">
                            {task.subject} • Deadline: {task.deadline}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {overdueNonHighPendingTasks.length > 0 && (
                  <div className="rounded-xl border border-red-400/20 bg-red-400/10 p-3">
                    <div className="mb-2 flex items-center gap-2">
                      <AlertTriangle size={17} className="text-red-300" />
                      <p className="text-sm font-bold text-red-300">
                        Overdue Tasks
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {overdueNonHighPendingTasks.slice(0, 4).map((task) => (
                        <li key={task.id} className="text-sm text-slate-300">
                          <span className="font-medium">{task.title}</span>
                          <p className="text-xs text-slate-500">
                            {task.subject} • {task.priority} Priority •{" "}
                            {getDeadlineStatus(task)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {dueSoonNonHighPendingTasks.length > 0 && (
                  <div className="rounded-xl border border-amber-400/20 bg-amber-400/10 p-3">
                    <div className="mb-2 flex items-center gap-2">
                      <Timer size={17} className="text-amber-300" />
                      <p className="text-sm font-bold text-amber-300">
                        Less Time Available
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {dueSoonNonHighPendingTasks.slice(0, 4).map((task) => (
                        <li key={task.id} className="text-sm text-slate-300">
                          <span className="font-medium">{task.title}</span>
                          <p className="text-xs text-slate-500">
                            {task.subject} • {task.priority} Priority •{" "}
                            {getDeadlineStatus(task)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                  <Clock3 className="mt-0.5 text-violet-300" size={18} />

                  <div>
                    <p className="text-sm font-semibold text-slate-100">
                      Notification logic
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      High priority pending tasks always appear. Low and medium
                      priority tasks are separated into overdue tasks and tasks
                      with less than 24 hours available.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {showSettings && (
          <div className="absolute right-0 top-14 z-50 w-[90vw] max-w-xs rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-2xl shadow-black/40">
            <div className="mb-3">
              <h3 className="font-bold text-slate-100">Settings</h3>
              <p className="mt-1 text-xs text-slate-400">
                Manage your planner data.
              </p>
            </div>

            <button
              onClick={onClearTasks}
              disabled={tasks.length === 0}
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                tasks.length === 0
                  ? "cursor-not-allowed border border-slate-800 bg-slate-950 text-slate-600"
                  : "border border-rose-400/30 bg-rose-400/10 text-rose-300 hover:bg-rose-400/20"
              }`}
            >
              <Trash2 size={17} />
              Clear All Tasks
            </button>

            <p className="mt-3 text-xs leading-5 text-slate-500">
              This removes all tasks from the current planner. With
              LocalStorage enabled, it also clears saved tasks.
            </p>
          </div>
        )}
      </div>
    </header>
  );
}