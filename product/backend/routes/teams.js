import express from "express";
import { getAllTeams, getTeamsByLeague } from "../controllers/teamsController.js";

const router = express.Router();

router.get("/", getAllTeams); // all teams
router.get("/league/:leagueId", getTeamsByLeague); // teams by league

export default router;
