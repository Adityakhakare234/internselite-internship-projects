const TaskCard = ({ task, onToggle, onEdit, onDelete }) => {
  const isOverdue =
    !task.completed && task.dueDate && new Date(task.dueDate) < new Date();

  const priorityClass = `priority-tag priority-tag--${task.priority.toLowerCase()}`;

  return (
    <div className={`task-card ${task.completed ? "task-card--completed" : ""}`}>
      <div className="task-card__top">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task._id)}
        />
        <h3 className="task-card__title">{task.title}</h3>
        <span className={priorityClass}>{task.priority}</span>
      </div>

      {task.description && (
        <p className="task-card__desc">{task.description}</p>
      )}

      <div className="task-card__bottom">
        {task.dueDate && (
          <span className={`task-card__due ${isOverdue ? "task-card__due--overdue" : ""}`}>
            Due: {new Date(task.dueDate).toLocaleDateString()}
            {isOverdue ? " (Overdue)" : ""}
          </span>
        )}

        <div className="task-card__actions">
          <button className="btn btn--small" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button
            className="btn btn--small btn--danger"
            onClick={() => onDelete(task._id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
