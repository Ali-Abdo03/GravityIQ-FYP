import { getAllTeams } from "../services/teamsService.js";

export const fetchTeams = async (req, res) => {
  try {
    const { leagueId, season } = req.query;
    const data = await getAllTeams(leagueId, season);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching teams", error });
  }
};
