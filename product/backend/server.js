import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import leaguesRoutes from "./routes/leagues.js";
import matchesRouter from "./routes/matches.js";
import teamsRouter from "./routes/teams.js";
import standingsRoutes from "./routes/standings.js"

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/leagues", leaguesRoutes);
app.use("/matches",matchesRouter);
app.use("/teams", teamsRouter);
app.use("/standings",standingsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
