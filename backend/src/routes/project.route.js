import express from "express";
import {
  createProject,
  deleteProject,
  fetchProjects,
  updateProject,
} from "../controllers/project.controller.js";
import { checkAuth } from "../middlewares/auth.middleware.js";
const router = express.Router();

router.get("/", fetchProjects);
router.post("/", checkAuth, createProject);
router.delete("/:id", checkAuth, deleteProject)
router.put('/:id', checkAuth, updateProject)

export default router;
