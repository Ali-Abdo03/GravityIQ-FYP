import { getAllLeagues } from "../services/leaguesService.js";

export const fetchLeagues = async (req, res) => {
  try {
    const data = await getAllLeagues();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching leagues", error });
  }
};
