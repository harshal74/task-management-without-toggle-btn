function TaskItem({ task, onToggleComplete, onEdit, onDelete }) {
  return (
    <div className={`task-item ${task.status === "Completed" ? "completed" : ""}`}>
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={`status-badge ${task.status.toLowerCase()}`}>
          {task.status}
        </span>
      </div>

      <p className="task-description">{task.description}</p>

      <p className="task-assignee">
        <strong>Assignee:</strong> {task.assignee}
      </p>

      <div className="task-actions">
        <button
          className="btn-complete"
          onClick={() => onToggleComplete(task.id)}
        >
          {task.status === "Pending" ? "Mark Complete" : "Mark Pending"}
        </button>

        <button className="btn-edit" onClick={() => onEdit(task)}>
          Edit
        </button>

        <button className="btn-delete" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
