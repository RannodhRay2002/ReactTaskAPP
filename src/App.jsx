import { useEffect, useMemo, useState } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState("all"); // all | active | completed
  const [query, setQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDarkMode]);

  const filtered = useMemo(() => {
    return tasks
      .filter(t =>
        filter === "active" ? !t.completed :
        filter === "completed" ? t.completed :
        true
      )
      .filter(t => t.title.toLowerCase().includes(query.toLowerCase()));
  }, [tasks, filter, query]);

  function addTask(title) {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks(prev => [
      { id: crypto.randomUUID(), title: trimmed, completed: false, createdAt: Date.now() },
      ...prev,
    ]);
  }

  function toggleTask(id) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  function updateTask(id, newTitle) {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, title: newTitle } : t)));
  }

  function clearCompleted() {
    setTasks(prev => prev.filter(t => !t.completed));
  }

  function toggleDarkMode() {
    setIsDarkMode(prev => !prev);
  }

  const remaining = tasks.filter(t => !t.completed).length;

  return (
    <div className="app">
      <h1>Task Tracker</h1>

      <TaskForm onAdd={addTask} />

      <div className="toolbar">
        <input
          className="search"
          placeholder="Search tasks…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />

        <div className="filters">
          <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>All</button>
          <button className={filter === "active" ? "active" : ""} onClick={() => setFilter("active")}>Active</button>
          <button className={filter === "completed" ? "active" : ""} onClick={() => setFilter("completed")}>Completed</button>
        </div>

        <button className="theme-toggle" onClick={toggleDarkMode}>
          {isDarkMode ? "☀️" : "🌙"}
        </button>
      </div>

      <TaskList
        tasks={filtered}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onUpdate={updateTask}
      />

      <div className="footer">
        <span>{remaining} remaining</span>
        <button className="danger" onClick={clearCompleted}>Clear completed</button>
      </div>
    </div>
  );
}
