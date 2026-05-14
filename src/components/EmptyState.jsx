import { ClipboardList } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 p-10 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-400/10 text-indigo-300">
        <ClipboardList size={28} />
      </div>

      <h3 className="mt-4 text-lg font-bold text-slate-100">
        No study tasks found
      </h3>

      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">
        Add your first study task or change the selected filter to view your
        tasks.
      </p>
    </div>
  );
}