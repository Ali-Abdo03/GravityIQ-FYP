import express from "express";
import { fetchLeagues } from "../controllers/leaguesController.js";

const router = express.Router();
router.get("/", fetchLeagues);

export default router;
