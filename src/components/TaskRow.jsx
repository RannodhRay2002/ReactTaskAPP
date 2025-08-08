// src/components/TaskRow.jsx
import { useState } from "react";

export default function TaskRow({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);

  const save = () => {
    onEdit(draft);
    setIsEditing(false);
  };

  const cancel = () => {
    setDraft(task.text);
    setIsEditing(false);
  };

  return (
    <li className={`task-row ${task.completed ? "done" : ""}`}>
      <label className="left">
        <input type="checkbox" checked={task.completed} onChange={onToggle} />
        {!isEditing ? (
          <span className="text">{task.text}</span>
        ) : (
          <input
            className="edit-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
              if (e.key === "Escape") cancel();
            }}
            autoFocus
          />
        )}
      </label>

      <div className="actions">
        {!isEditing ? (
          <>
            <button className="btn" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button className="btn danger" onClick={onDelete}>
              Delete
            </button>
          </>
        ) : (
          <>
            <button className="btn primary" onClick={save}>
              Save
            </button>
            <button className="btn" onClick={cancel}>
              Cancel
            </button>
          </>
        )}
      </div>
    </li>
  );
}
