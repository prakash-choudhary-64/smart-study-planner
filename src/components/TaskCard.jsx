import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Trash2,
  BookOpen,
} from "lucide-react";

export default function TaskCard({ task, onCompleteTask, onDeleteTask }) {
  function getPriorityClass(priority) {
    if (priority === "High") {
      return "bg-rose-400/10 text-rose-300 border-rose-400/30";
    }

    if (priority === "Medium") {
      return "bg-amber-400/10 text-amber-300 border-amber-400/30";
    }

    return "bg-emerald-400/10 text-emerald-300 border-emerald-400/30";
  }

  return (
    <article
      className={`rounded-2xl border p-5 shadow-lg transition hover:-translate-y-1 hover:bg-slate-900 ${
        task.completed
          ? "border-emerald-400/30 bg-emerald-400/5"
          : "border-slate-800 bg-slate-950/70"
      }`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3
            className={`text-lg font-bold ${
              task.completed
                ? "text-slate-400 line-through"
                : "text-slate-50"
            }`}
          >
            {task.title}
          </h3>

          <div className="mt-2 flex items-center gap-2 text-sm text-slate-400">
            <BookOpen size={15} />
            <span>{task.subject}</span>
          </div>
        </div>

        <button
          onClick={() => onDeleteTask(task.id)}
          className="rounded-xl border border-slate-700 p-2 text-slate-400 transition hover:border-rose-400/40 hover:bg-rose-400/10 hover:text-rose-300"
        >
          <Trash2 size={17} />
        </button>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <span
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${getPriorityClass(
            task.priority
          )}`}
        >
          {task.priority} Priority
        </span>

        <span
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${
            task.completed
              ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
              : "border-violet-400/30 bg-violet-400/10 text-violet-300"
          }`}
        >
          {task.completed ? "Completed" : "Pending"}
        </span>
      </div>

      <div className="mb-5 flex items-center gap-2 text-sm text-slate-400">
        <CalendarDays size={16} />
        <span>Deadline: {task.deadline}</span>
      </div>

      <button
        onClick={() => onCompleteTask(task.id)}
        className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
          task.completed
            ? "border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800"
            : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
        }`}
      >
        {task.completed ? <Circle size={17} /> : <CheckCircle2 size={17} />}
        {task.completed ? "Mark as Pending" : "Mark Complete"}
      </button>
    </article>
  );
}