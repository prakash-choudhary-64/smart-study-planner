export default function FilterBar({ activeFilter, onFilterChange }) {
  const filters = ["All", "Pending", "Completed", "High Priority"];

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const isActive = activeFilter === filter;

        return (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
              isActive
                ? "bg-indigo-400 text-slate-950"
                : "border border-slate-700 bg-slate-950 text-slate-300 hover:bg-slate-800"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}