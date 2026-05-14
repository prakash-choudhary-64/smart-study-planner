import { useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import StatsCards from "./components/StatsCards";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("smart-study-tasks");

    if (savedTasks) {
      return JSON.parse(savedTasks);
    }

    return [];
  });

  const [activeFilter, setActiveFilter] = useState("All");
  const [highlightForm, setHighlightForm] = useState(false);

  const taskFormRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("smart-study-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleNewTaskClick() {
    taskFormRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    setHighlightForm(true);

    setTimeout(() => {
      const titleInput = document.getElementById("task-title");
      titleInput?.focus();
    }, 400);

    setTimeout(() => {
      setHighlightForm(false);
    }, 1400);
  }

  function handleAddTask(newTask) {
    setTasks([...tasks, newTask]);
  }

  function handleCompleteTask(taskId) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          completed: !task.completed,
        };
      }

      return task;
    });

    setTasks(updatedTasks);
  }

  function handleDeleteTask(taskId) {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(updatedTasks);
  }
  function handleClearTasks() {
  const confirmClear = window.confirm(
    "Are you sure you want to delete all study tasks?"
  );

  if (confirmClear) {
    setTasks([]);
  }
}

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = tasks.filter((task) => !task.completed).length;
  const highPriorityTasks = tasks.filter(
    (task) => task.priority === "High"
  ).length;

  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Pending") return !task.completed;
    if (activeFilter === "Completed") return task.completed;
    if (activeFilter === "High Priority") return task.priority === "High";

    return true;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <Header tasks={tasks} onClearTasks={handleClearTasks} />

        <Hero onNewTaskClick={handleNewTaskClick} />

        <StatsCards
          totalTasks={totalTasks}
          completedTasks={completedTasks}
          pendingTasks={pendingTasks}
          highPriorityTasks={highPriorityTasks}
        />

        <main className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[360px_1fr]">
          <div ref={taskFormRef} className="space-y-6">
            <TaskForm
              onAddTask={handleAddTask}
              highlightForm={highlightForm}
            />

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg">
              <p className="text-sm font-semibold text-indigo-300">
                Study Tip
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-50">
                Keep tasks small.
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Instead of writing “Study React”, write “Revise useState” or
                “Practice list rendering”. Small tasks are easier to finish.
              </p>
            </div>
          </div>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 shadow-lg">
            <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h2 className="text-xl font-bold text-slate-50">
                  Study Tasks
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Track your tasks by status, subject, priority, and deadline.
                </p>
              </div>

              <FilterBar
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
              />
            </div>

            <TaskList
              tasks={filteredTasks}
              onCompleteTask={handleCompleteTask}
              onDeleteTask={handleDeleteTask}
            />
          </section>
        </main>
      </div>
    </div>
  );
}