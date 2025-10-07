import { getTeamsByLeagueRepository, getAllTeamsRepository } from "../repositories/teamsRepository.js";

export const getAllTeamsService = async () => {
    return await getAllTeamsRepository();
};

export const getTeamsByLeagueService = async (leagueId) => {
    return await getTeamsByLeagueRepository(leagueId);
};
