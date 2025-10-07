import { getLeagues } from "../services/leaguesService.js";

export const getAllLeagues = async (req, res) => {
    try {
        const leagues = await getLeagues();
        res.json(leagues);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};