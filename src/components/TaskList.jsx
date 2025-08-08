import TaskRow from "./TaskRow.jsx";

export default function TaskList({ tasks, onToggle, onDelete, onUpdate }) {
  if (tasks.length === 0) {
    return <p className="empty">No tasks yet. Add one! 🎯</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map(t => (
        <TaskRow
          key={t.id}
          task={t}
          onToggle={() => onToggle(t.id)}
          onDelete={() => onDelete(t.id)}
          onUpdate={(title) => onUpdate(t.id, title)}
        />
      ))}
    </ul>
  );
}
