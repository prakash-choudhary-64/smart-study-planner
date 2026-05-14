import { useState } from "react";
import { PlusCircle } from "lucide-react";

export default function TaskForm({ onAddTask,highlightForm }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [deadline, setDeadline] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (title.trim() === "" || subject.trim() === "" || deadline === "") {
      alert("Please fill all fields before adding a task.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      subject: subject.trim(),
      priority,
      deadline,
      completed: false,
    };

    onAddTask(newTask);

    setTitle("");
    setSubject("");
    setPriority("Medium");
    setDeadline("");
  }

  return (
    <section className={`rounded-2xl border bg-slate-900/70 p-5 shadow-lg transition duration-500 ${
    highlightForm
      ? "border-indigo-300 ring-4 ring-indigo-400/20"
      : "border-slate-800"
  }`}>
      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-50">Add Study Task</h2>
        <p className="mt-1 text-sm text-slate-400">
          Create a task with subject, priority, and deadline.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Task Title
          </label>
          <input
            id="task-title"
            type="text"
            placeholder="Example: Revise React useEffect"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-indigo-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Subject
          </label>
          <input
            type="text"
            placeholder="Example: Web Development"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-indigo-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Priority
          </label>
          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-indigo-400"
          >
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Deadline
          </label>
          <input
            type="date"
            value={deadline}
            onChange={(event) => setDeadline(event.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-indigo-400"
          />
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-400 px-4 py-3 text-sm font-semibold text-slate-950 shadow-md transition hover:bg-indigo-300"
        >
          <PlusCircle size={18} />
          Add Task
        </button>
      </form>
    </section>
  );
}