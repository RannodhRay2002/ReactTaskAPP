import TaskRow from "./TaskRow.jsx";

export default function TaskList({ tasks }) {
  if (!tasks.length) {
    return <p className="empty">No tasks yet. Add one above 👆</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((t) => (
        <TaskRow key={t.id} task={t} />
      ))}
    </ul>
  );
}
