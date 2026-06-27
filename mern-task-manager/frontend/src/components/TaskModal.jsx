import { useState, useEffect } from "react";

// Used for both "create task" and "edit task" - if existingTask is passed, it's edit mode
const TaskModal = ({ existingTask, onClose, onSave }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (existingTask) {
      setTitle(existingTask.title || "");
      setDescription(existingTask.description || "");
      setPriority(existingTask.priority || "Medium");
      setDueDate(existingTask.dueDate ? existingTask.dueDate.split("T")[0] : "");
    }
  }, [existingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    onSave({
      title,
      description,
      priority,
      dueDate: dueDate || null,
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2 className="modal__title">
          {existingTask ? "Edit Task" : "Add New Task"}
        </h2>

        <form onSubmit={handleSubmit}>
          <label className="modal__label">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="modal__input"
            placeholder="e.g. Finish project report"
          />

          <label className="modal__label">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="modal__textarea"
            placeholder="Optional details..."
          />

          <label className="modal__label">Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="modal__input"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <label className="modal__label">Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="modal__input"
          />

          {error && <p className="error-text">{error}</p>}

          <div className="modal__actions">
            <button type="button" className="btn btn--outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              {existingTask ? "Update Task" : "Add Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
