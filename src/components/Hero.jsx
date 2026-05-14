export default function Hero({ onNewTaskClick }) {
  return (
    <section className="mt-8 flex flex-col justify-between gap-5 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg md:flex-row md:items-center">
      <div>
        <p className="mb-2 text-sm font-medium text-indigo-300">
          Smart Study Planner
        </p>

        <h2 className="text-3xl font-bold tracking-tight text-slate-50 md:text-4xl">
          Study Smart, Not Hard.
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
          Plan better. Study smarter. Finish on time. Manage your academic
          tasks with priorities, deadlines, and progress tracking.
        </p>
      </div>

      <button
        onClick={onNewTaskClick}
        className="rounded-xl bg-indigo-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-md transition hover:bg-indigo-300"
      >
        + New Task
      </button>
    </section>
  );
}