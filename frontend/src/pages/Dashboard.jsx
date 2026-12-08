import { useState, useEffect } from 'react';
import { apiRequest } from '../services/api';
import ProjectCard from '../components/ProjectCard';


 // Dashboard Page
 //Displays all projects owned by the logged-in user and provides a form
 //to create new projects or delete existing ones.

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');

  // Fetch the logged-in user's projects when the Dashboard mounts
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await apiRequest('/api/projects');
        setProjects(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Create a new project via POST /api/projects and prepend it to state
  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setError('');
    setCreating(true);

    try {
      const newProject = await apiRequest('/api/projects', {
        method: 'POST',
        body: JSON.stringify({ name, description }),
      });

      setProjects((prev) => [newProject, ...prev]);
      setName('');
      setDescription('');
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  };

  // Delete a project and remove it from local state
  const handleDeleteProject = async (projectId) => {
    setError('');
    try {
      await apiRequest(`/api/projects/${projectId}`, {
        method: 'DELETE',
      });
      setProjects((prev) => prev.filter((proj) => proj._id !== projectId));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>My Projects</h1>
        <p className="subtitle">Create a project workspace and organize your tasks</p>
      </header>

      {error && <div className="error-banner">{error}</div>}

      {/* Form to create a new project */}
      <form onSubmit={handleCreateProject} className="card create-form">
        <h2>New Project</h2>
        <div className="form-row">
          <input
            type="text"
            placeholder="Project name (e.g., Capstone App)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Short description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" disabled={creating}>
            {creating ? 'Creating...' : '+ Add Project'}
          </button>
        </div>
      </form>

      {/* Loading, empty, or project grid display */}
      {loading ? (
        <div className="status-message">Loading your projects...</div>
      ) : projects.length === 0 ? (
        <div className="card empty-state">
          <p>You don&apos;t have any projects yet. Create your first project above!</p>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
              onDelete={handleDeleteProject}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;