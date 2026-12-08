import {Link} from 'react-router-dom';

//ProjectCard Component
//Renders an individual project summary card on the Dashboard with links
//to open its task board or delete the project.

const ProjectCard = ({project, onDelete}) =>{
    return(
        <div className='card project-card'> 
            <div className='project-card-body'>
                <h3>{project.name}</h3>
                <p className="project-desc">
                    {project.description || 'No description provided.'}
                </p>
            </div>

            <div className='project-card-actions'>
                {/* Navigate to /projects/:id to view and manage this project's tasks */}

                <Link to={`/projects/${project._id}`} className="btn btn-primary">
                    Open Tasks
                </Link>

                <button
                    type="button"
                    onClick={() => onDelete(project._id)}
                    className="btn btn-danger"
                >
                    Delete
                </button>

            </div>

        </div>
    );
};
export default ProjectCard;