import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");

  function submit(e) {
    e.preventDefault();
    onAdd(title);
    setTitle("");
  }

  return (
    <form onSubmit={submit} className="task-form">
      <input
        autoFocus
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Add a new task…"
      />
      <button type="submit">Add</button>
    </form>
  );
}
