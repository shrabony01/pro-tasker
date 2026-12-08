import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiRequest } from '../services/api';
import TaskItem from '../components/TaskItem';


 // ProjectDetails Page
 //Displays a single project's header (with inline project edit), a form to add tasks,
 //and the list of all tasks belonging to this project.
 
const ProjectDetails = () => {
  const { id } = useParams();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Project edit state
  const [editingProject, setEditingProject] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [projectDesc, setProjectDesc] = useState('');

  // New task form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('To Do');
  const [addingTask, setAddingTask] = useState(false);

  // Fetch both the project details and its nested tasks on mount or when :id changes
  useEffect(() => {
    const fetchProjectAndTasks = async () => {
      setLoading(true);
      setError('');
      try {
        const [projectData, tasksData] = await Promise.all([
          apiRequest(`/api/projects/${id}`),
          apiRequest(`/api/projects/${id}/tasks`),
        ]);

        setProject(projectData);
        setProjectName(projectData.name);
        setProjectDesc(projectData.description || '');
        setTasks(tasksData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjectAndTasks();
  }, [id]);

  // Update project name/description via PUT /api/projects/:id
  const handleUpdateProject = async (e) => {
    e.preventDefault();
    if (!projectName.trim()) return;

    setError('');
    try {
      const updated = await apiRequest(`/api/projects/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ name: projectName, description: projectDesc }),
      });
      setProject(updated);
      setEditingProject(false);
    } catch (err) {
      setError(err.message);
    }
  };

  // Create a new task via POST /api/projects/:projectId/tasks
  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setError('');
    setAddingTask(true);

    try {
      const newTask = await apiRequest(`/api/projects/${id}/tasks`, {
        method: 'POST',
        body: JSON.stringify({ title, description, status }),
      });

      setTasks((prev) => [newTask, ...prev]);
      setTitle('');
      setDescription('');
      setStatus('To Do');
    } catch (err) {
      setError(err.message);
    } finally {
      setAddingTask(false);
    }
  };

  // Update an existing task via PUT /api/projects/:projectId/tasks/:taskId
  const handleUpdateTask = async (taskId, updates) => {
    setError('');
    try {
      const updatedTask = await apiRequest(`/api/projects/${id}/tasks/${taskId}`, {
        method: 'PUT',
        body: JSON.stringify(updates),
      });

      setTasks((prev) =>
        prev.map((task) => (task._id === taskId ? updatedTask : task))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete a task via DELETE /api/projects/:projectId/tasks/:taskId
  const handleDeleteTask = async (taskId) => {
    setError('');
    try {
      await apiRequest(`/api/projects/${id}/tasks/${taskId}`, {
        method: 'DELETE',
      });

      setTasks((prev) => prev.filter((task) => task._id !== taskId));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <div className="status-message">Loading project details...</div>;
  }

  if (!project) {
    return (
      <div className="page-container">
        <div className="error-banner">{error || 'Project not found'}</div>
        <Link to="/dashboard" className="btn btn-outline">
          &larr; Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <Link to="/dashboard" className="back-link">
        &larr; Back to Dashboard
      </Link>

      {error && <div className="error-banner">{error}</div>}

      {/* Project header with inline edit toggle */}
      <div className="card project-banner">
        {editingProject ? (
          <form onSubmit={handleUpdateProject} className="project-edit-form">
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Project description"
              value={projectDesc}
              onChange={(e) => setProjectDesc(e.target.value)}
            />
            <div className="project-card-actions">
              <button type="submit" className="btn btn-primary">
                Save Project
              </button>
              <button
                type="button"
                onClick={() => {
                  setProjectName(project.name);
                  setProjectDesc(project.description || '');
                  setEditingProject(false);
                }}
                className="btn btn-outline"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="project-banner-content">
            <div>
              <h1>{project.name}</h1>
              <p className="subtitle">
                {project.description || 'No description provided.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditingProject(true)}
              className="btn btn-outline"
            >
              Edit Project
            </button>
          </div>
        )}
      </div>

      {/* Add new task form */}
      <form onSubmit={handleCreateTask} className="card create-form">
        <h2>Add Task</h2>
        <div className="form-row">
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
          <button type="submit" className="btn btn-primary" disabled={addingTask}>
            {addingTask ? 'Adding...' : '+ Add Task'}
          </button>
        </div>
      </form>

      {/* Task list */}
      <section className="tasks-section">
        <h2>Tasks ({tasks.length})</h2>
        {tasks.length === 0 ? (
          <div className="card empty-state">
            <p>No tasks in this project yet. Add one above to get started!</p>
          </div>
        ) : (
          <div className="tasks-list">
            {tasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                onUpdate={handleUpdateTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ProjectDetails;