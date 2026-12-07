import Project from '../models/Project.js';
import Task from '../models/Task.js';

// Get all projects owned by the logged-in user
// Get/api/projects,  access:private

export const getProjects = async (req, res) =>{
    try{
        //Filter strictly by req.user._id so users only see their own projects
        const projects = await Project.find({user: req.user._id}).sort({createdAt: -1});
        res.status(200).json(projects);
    }catch(error){
        res.status(500).json({message: error.message});
    }
};

//Create new project for the logged-in user
// POST/api/projects  acess:private
export const createProject = async(req, res)=>{
    try{
        const {name,description} = req.body;
        if(!name || !name.trim()) {
            return res.status(400).json({message: 'Project name is required'});
        }
        //Attach req.user._id as the owner of the new project
        const project = await Project.create({
            name,
            description: description || '',
            user: req.user._id,
        });

        res.status(201).json(project);
    }catch(error){
        res.status(500).json({message: error.message});
    }
};
//Get a single project by ID
// GET /api/projects/:id ,private
export const getProjectById = async(req, res) =>{
    try{
        const project = await Project.findById(req.params.id);

        if(!project){
            return res.status(404).json({message: 'Project not found'});
        }
        // Ownership authorization check
        if(project.user.toString() !==req.user._id.toString()){
            return res.status(403).json({message: 'Not authorized to veiw this project'});
        }
        res.status(200).json(project);
    }catch(error){
        res.status(500).json({message:error.message});
    }
};
//Update a project by ID
// PUT /api/projects/:id ,Private
export const updateProject = async (req,res) =>{
    try{
        const project = await Project.findById(req.params.id);

        if(!project){
            return res.status(404).json({message: 'Project not found'});
        }
        //Ownership authorization check
        if(project.user.toString() !== req.user._id.toString()){
            return res.status(403).json({message: 'Not authorized to update this project'});
        }
        project.name = req.body.name ?? project.name;
        project.description = req.body.description ?? project.description;

        const updatedProject = await project.save();
        res.status(200).json(updatedProject);
    }catch(error){
        res.status(500).json({message:error.message});
    }
};

//Delete a project and all its associated tasks
//DELETE /api/projects/:id

export const deleteProject = async (req,res) =>{
    try{
        const project = await Project.findById(req.params.id);

        if(!project){
            return res.status(404).json({message: 'Project not found'});
        }
        // Ownership authorization check
        if(project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({message: 'Not authorized to delete this project'});
        }
        // Remove all tasks belonging to this project
        await Task.deleteMany({project: project._id });
        await project.deleteOne();

        res.status(200).json({message: 'Project and its tasks deleted successfully'});
    }catch(error){
        res.status(500).json({message: error.message});
    }
};