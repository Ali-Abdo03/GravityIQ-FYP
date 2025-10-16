import { getAllMatches } from "../services/matchesService.js";

export const fetchMatches = async (req, res) => {
  try {
    const { leagueId, season } = req.query;
    const data = await getAllMatches(leagueId, season);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching matches", error });
  }
};
