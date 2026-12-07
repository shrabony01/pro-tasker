import express from "express";
import {
  getProjects,
  createProject,
  getProjectById,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";

import protect from "../middleware/authMiddleware.js";
import taskRoutes from "./taskRoutes.js";

const router = express.Router();

// Protect all project routes with JWT authentication
router.use(protect);

// Nested task routes: /api/projects/:projectId/tasks
router.use("/:projectId/tasks", taskRoutes);

// Routes mounted at /api/projects
router.route("/").get(getProjects).post(createProject);

// Routes mounted at /api/projects/:id
router
  .route("/:id")
  .get(getProjectById)
  .put(updateProject)
  .delete(deleteProject);

export default router;
