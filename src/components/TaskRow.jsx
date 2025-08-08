import { useState } from "react";

export default function TaskRow({ task, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  function save() {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== task.title) onUpdate(trimmed);
    setEditing(false);
  }

  return (
    <li className={`task ${task.completed ? "done" : ""}`}>
      <label className="left">
        <input type="checkbox" checked={task.completed} onChange={onToggle} />
        {editing ? (
          <input
            className="edit"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter") save();
              if (e.key === "Escape") { setDraft(task.title); setEditing(false); }
            }}
            onBlur={save}
            autoFocus
          />
        ) : (
          <span onDoubleClick={() => setEditing(true)}>{task.title}</span>
        )}
      </label>

      <div className="right">
        {!editing && <button onClick={() => setEditing(true)}>Edit</button>}
        <button className="danger" onClick={onDelete}>Delete</button>
      </div>
    </li>
  );
}
