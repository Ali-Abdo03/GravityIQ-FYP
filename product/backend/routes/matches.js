import express from 'express';
import { getAllMatches } from '../controllers/matchesController.js';

const router = express.Router();

router.get('/', getAllMatches);

export default router; // ⬅️ This line is crucial
