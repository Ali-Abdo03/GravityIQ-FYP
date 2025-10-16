import apiFootball from "../repositories/apiFootballRepository.js";

export const getAllMatches = async (leagueId, season) => {
  try {
    const response = await apiFootball.get("/fixtures", {
      params: {
        league: leagueId,
        season: season,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching matches:", error.response?.status, error.response?.data);
    throw error;
  }
};
