import { getAllStandings } from "../services/standingsService.js"

export const fetchStandings = async (req, res) => {
  try {
    const { leagueId, season } = req.query
    const data = await getAllStandings(leagueId, season)
    res.json(data)
  } catch (error) {
    res.status(500).json({ message: "Error fetching standings", error })
  }
}
