import Task from "../models/Task.js";
import Project from "../models/Project.js";

//verifyProjectOwnership
// Looks up the parent project by projectId and checks if req.user._id owns it.
// Returns { project } if authorized, or { errorStatus, errorMessage } otherwise.

const verifyProjectOwnership = async (projectId, userId) =>{

    const project = await Project.findById(projectId);

    if(!project){
        return { errorStatus: 404, errorMessage: "Parent project not found" };
    }

    if(project.user.toString() !== userId.toString()){
        return {
          errorStatus: 403,
          errorMessage: "Not authorized to access tasks in this project",
        };

    }
    return { project };
    
};

// Get all tasks belonging to an owned project
// GET /api/projects/:projectId/tasks  ,Private
export const getTasksByProject = async (req, res) =>{

    try{
        const {errorStatus, errorMessage} = await verifyProjectOwnership(
            req.params.projectId,
            req.user._id
        );
        if(errorStatus){
            return res.status(errorStatus).json({ message: errorMessage });

        }
        const tasks = await Task.find({project: req.params.projectId}) .sort({createdAt:-1});
        res.status(200).json(tasks);
    } catch(error){
        res.status(500).json({message: error.message});
    }

};

//Create a new task inside an owned project
// POST/api/projects/:projectId/tasks ,private

export const createTask = async (req,res)=>{
    try{
        const {errorStatus,errorMessage} = await verifyProjectOwnership(
            req.params.projectId,
            req.user._id
        );
        if(errorStatus){
            return res.status(errorStatus).json({message: errorMessage});
        }
        const {title,description,status} = req.body;
        if(!title || !title.trim()){
            return res.status(400).json({ message: "Task title is required" });
        }

        const task = await Task.create({
            title,
            description: description || '',
            status: status || 'To Do',
            project: req.params.projectId,
        });
        res.status(201).json(task);
    } catch(error){
        res.status(500).json({ message: error.message });

    }
};
//Update a task's title, description, or status within an owned project
// PUT /api/projects/:projectId/tasks/:taskId ,private

export const updateTask = async (req,res)=>{
    try{
        const {errorStatus, errorMessage} = await verifyProjectOwnership(
            req.params.projectId,
            req.user._id
        )
        if(errorStatus){
            return res.status(errorStatus).json({ message: errorMessage });
        }
        // Ensure the task exists and actually belongs to this project
        const task = await Task.findOne({
            _id: req.params.taskId,
            project: req.params.projectId,
        });
        if(!task){
            return res.status(404).json({message: 'Task not found in this project'});
        }
        task.title = req.body.title ?? task.title;
        task.description = req.body.description ?? task.description;
        task.status = req.body.status ?? task.status;

        const updateTask = await task.save();
        res.status(200).json(updateTask);
    }catch(error){
        res.status(500).json({message:error.message});
    }
};

//Delete a task from an owned project
// DELETE /api/projects/:projectId/tasks/:taskId

export const deleteTask = async (req,res) =>{
    try{
        const{errorStatus,errorMessage} = await verifyProjectOwnership(
            req.params.projectId,
            req.user._id
        );
        if(errorStatus){
            return res.status(errorStatus).json({message:errorMessage});
        }
        const task = await Task.findOne({
            _id:req.params.taskId,
            project: req.params.projectId,
        });
        if(!task){
            return res.status(404).json({message: 'Task not found in this project'});
        }
        await task.deleteOne();
        res.status(200).json({message: 'Task deleted successfully'});
    }catch(error){
        res.status(500).json({message:error.message});
    }
};