import { useState } from 'react';

 // TaskItem Component
 // Renders a single task row/card inside a project with status dropdown,
 // inline edit mode, and delete action.
 
const TaskItem = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [status, setStatus] = useState(task.status);

  // Save edited title, description, and status
  const handleSave = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    await onUpdate(task._id, { title, description, status });
    setIsEditing(false);
  };

  // Immediately update status when user changes the dropdown outside edit mode
  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    await onUpdate(task._id, { status: newStatus });
  };

  // Map task status to a CSS badge class
  const statusClass =
    task.status === 'Done'
      ? 'badge-done'
      : task.status === 'In Progress'
      ? 'badge-progress'
      : 'badge-todo';

  return (
    <div className="card task-item">
      {isEditing ? (
        <form onSubmit={handleSave} className="task-edit-form">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Task details (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
          <div className="task-actions">
            <button type="submit" className="btn btn-primary">
              Save
            </button>
            <button
              type="button"
              onClick={() => {
                setTitle(task.title);
                setDescription(task.description || '');
                setStatus(task.status);
                setIsEditing(false);
              }}
              className="btn btn-outline"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="task-info">
            <div className="task-header">
              <h4>{task.title}</h4>
              <span className={`badge ${statusClass}`}>{task.status}</span>
            </div>
            {task.description && <p className="task-desc">{task.description}</p>}
          </div>

          <div className="task-actions">
            <select
              aria-label="Task status"
              value={task.status}
              onChange={handleStatusChange}
              className="status-select"
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>

            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="btn btn-outline"
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => onDelete(task._id)}
              className="btn btn-danger"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskItem;