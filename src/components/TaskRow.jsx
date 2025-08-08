export default function TaskRow({ task }) {
  return (
    <li className="task-row">
      <span>{task.text}</span>
      {/* Stage 2: add checkbox/edit/delete here */}
    </li>
  );
}
