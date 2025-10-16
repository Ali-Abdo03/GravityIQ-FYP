import apiFootball from "../repositories/apiFootballRepository.js";

export const getAllTeams = async (leagueId, season) => {
  try {
    const response = await apiFootball.get("/teams", {
      params: {
        league: leagueId,
        season: season,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching teams:", error.response?.status, error.response?.data);
    throw error;
  }
};
