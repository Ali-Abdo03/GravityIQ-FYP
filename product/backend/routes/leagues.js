import express from 'express';
import { getAllLeagues } from '../controllers/leaguesController.js';

const router = express.Router();

router.get('/', getAllLeagues);

export default router;
