import express from 'express';
import { protectRoute } from '../middlewares/auth.middleware.js';
const router = express.Router();
import { getAllTeams, createTeam, getTeamById, updateTeam, deleteTeam } from '../controllers/team.controller.js';
router.use(protectRoute); // Protect all routes below

router.post('/create', createTeam);
router.get('/all', getAllTeams);
router.get('/:id', getTeamById);
router.put('/:id', updateTeam);
router.delete('/:id', deleteTeam);
export default router;