import express from 'express';
import { protectRoute } from '../middlewares/auth.middleware.js';
const router = express.Router();
import { createProject, getAllProjects, getProjectById, updateProject, deleteProject } from '../controllers/projects.controller.js';

router.post('/create', protectRoute, createProject);
router.get('/all', protectRoute, getAllProjects);
router.get('/:id', protectRoute, getProjectById);
router.put('/:id', protectRoute, updateProject);
router.delete('/:id', protectRoute, deleteProject);
export default router;