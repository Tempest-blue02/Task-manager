import { useMemo, useState } from "react";
import "./App.css";

const initialTasks = [
  { id: 1, title: "Review project requirements", completed: false },
  { id: 2, title: "Build task manager", completed: true },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("all");

  function addTask(event) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    setTasks((current) => [
      ...current,
      { id: Date.now(), title: trimmedTitle, completed: false },
    ]);
    setTitle("");
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  const filteredTasks = useMemo(() => {
    if (filter === "active") return tasks.filter((task) => !task.completed);
    if (filter === "completed") return tasks.filter((task) => task.completed);
    return tasks;
  }, [tasks, filter]);

  const activeCount = tasks.filter((task) => !task.completed).length;

  return (
    <main className="app">
      <section className="card">
        <header>
          <p className="eyebrow">PERSONAL TASK MANAGER</p>
          <h1>My Tasks</h1>
          <p className="subtitle">{activeCount} active task{activeCount === 1 ? "" : "s"}</p>
        </header>

        <form className="add-form" onSubmit={addTask}>
          <input
            aria-label="Task title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Add a task and press Enter"
          />
          <button type="submit">Add Task</button>
        </form>

        <nav className="filters" aria-label="Task filters">
          {["all", "active", "completed"].map((value) => (
            <button
              key={value}
              type="button"
              className={filter === value ? "filter active" : "filter"}
              onClick={() => setFilter(value)}
            >
              {value[0].toUpperCase() + value.slice(1)}
            </button>
          ))}
        </nav>

        <ul className="task-list">
          {filteredTasks.length === 0 ? (
            <li className="empty">No tasks in this view.</li>
          ) : (
            filteredTasks.map((task) => (
              <li className={task.completed ? "task completed" : "task"} key={task.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span>{task.title}</span>
                </label>
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  );
}

export default App;
