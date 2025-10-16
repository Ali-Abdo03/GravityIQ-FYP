import express from "express";
import { fetchMatches } from "../controllers/matchesController.js";

const router = express.Router();
router.get("/", fetchMatches);

export default router;
