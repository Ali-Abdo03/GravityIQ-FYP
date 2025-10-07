import { getTeamsByLeagueService, getAllTeamsService } from "../services/teamsService.js";

export const getAllTeams = async (req, res) => {
    try {
        const teams = await getAllTeamsService();
        res.json(teams);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getTeamsByLeague = async (req, res) => {
    try {
        const leagueId = req.params.leagueId;
        const teams = await getTeamsByLeagueService(leagueId);
        res.json(teams);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
