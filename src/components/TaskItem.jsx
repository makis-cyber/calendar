export default function TaskItem({ task, onToggleComplete, onEdit, onDelete }) {
  return (
    <article className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-main">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <small>Reminder: {task.reminderTime}</small>
      </div>
      <div className="task-actions">
        <button className="btn" onClick={() => onToggleComplete(task.id)}>
          {task.completed ? 'Undo' : 'Complete'}
        </button>
        <button className="btn" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn danger" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}
