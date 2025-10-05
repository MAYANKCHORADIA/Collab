import express from 'express';
import { protectRoute } from '../middlewares/auth.middleware.js';
const router = express.Router();
import { createTask, getAllTasks, getTaskById, updateTask, deleteTask } from '../controllers/task.controller.js';

router.post('/create', protectRoute, createTask);
router.get('/all', protectRoute, getAllTasks);
router.get('/:id', protectRoute, getTaskById);
router.put('/:id', protectRoute, updateTask);
router.delete('/:id', protectRoute, deleteTask);
export default router;