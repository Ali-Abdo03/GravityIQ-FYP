import apiFootball from "../repositories/apiFootballRepository.js"

export const getAllStandings = async (leagueId, season) => {
  try {
    const response = await apiFootball.get("/standings", {
      params: {
        league: leagueId,
        season: season,
      },
    })
    return response.data
  } catch (error) {
    console.error("Error fetching standings:", error.response?.status, error.response?.data)
    throw error
  }
}
