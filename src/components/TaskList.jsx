// src/components/TaskList.jsx
import TaskRow from "./TaskRow.jsx";

export default function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  if (!tasks.length) return <p className="empty">No tasks yet. Add one!</p>;

  return (
    <ul className="task-list">
      {tasks.map((t) => (
        <TaskRow
          key={t.id}
          task={t}
          onToggle={() => onToggle(t.id)}
          onDelete={() => onDelete(t.id)}
          onEdit={(newText) => onEdit(t.id, newText)}
        />
      ))}
    </ul>
  );
}
