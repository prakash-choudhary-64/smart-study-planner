import {
  ClipboardList,
  CheckCircle2,
  Clock3,
  AlertTriangle,
} from "lucide-react";

export default function StatsCards({
  totalTasks,
  completedTasks,
  pendingTasks,
  highPriorityTasks,
}) {
  return (
    <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Total Tasks
          </p>
          <ClipboardList size={18} className="text-indigo-300" />
        </div>

        <h3 className="mt-4 text-3xl font-bold text-slate-50">{totalTasks}</h3>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Completed
          </p>
          <CheckCircle2 size={18} className="text-emerald-300" />
        </div>

        <h3 className="mt-4 text-3xl font-bold text-emerald-300">
          {completedTasks}
        </h3>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Pending
          </p>
          <Clock3 size={18} className="text-violet-300" />
        </div>

        <h3 className="mt-4 text-3xl font-bold text-violet-300">
          {pendingTasks}
        </h3>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            High Priority
          </p>
          <AlertTriangle size={18} className="text-rose-300" />
        </div>

        <h3 className="mt-4 text-3xl font-bold text-rose-300">
          {highPriorityTasks}
        </h3>
      </div>
    </section>
  );
}