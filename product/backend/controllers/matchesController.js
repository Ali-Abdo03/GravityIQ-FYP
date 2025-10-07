import { getMatches } from "../services/matchesService.js";

export const getAllMatches = async (req, res) => {
    try {
        const matches = await getMatches();
        res.json(matches);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
