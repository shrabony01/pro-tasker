import express from "express";
import {
  getTasksByProject,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";
import protect from "../middleware/authMiddleware.js";

//allows this router to read :projectId from the parent /api/projects/:projectId/tasks path
const router = express.Router({ mergeParams: true });

// Protect all task routes with JWT authentication
router.use(protect);

// Routes mounted at /api/projects/:projectId/tasks
router.route("/").get(getTasksByProject).post(createTask);

// Routes mounted at /api/projects/:projectId/tasks/:taskId
router.route("/:taskId").put(updateTask).delete(deleteTask);

export default router;
