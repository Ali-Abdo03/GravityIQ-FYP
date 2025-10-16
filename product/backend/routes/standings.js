import express from "express"
import { fetchStandings } from "../controllers/standingsController.js"

const router = express.Router()

router.get("/", fetchStandings)

export default router
