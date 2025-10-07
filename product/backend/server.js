import express from "express";
import teamsRoutes from "./routes/teams.js";

const app = express();
app.use(express.json());

app.use("/teams", teamsRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
