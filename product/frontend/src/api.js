const API_BASE_URL = "http://localhost:5000"

export const fetchLeagues = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/leagues`)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const data = await response.json()
    console.log("Leagues data:", data)
    return data
  } catch (error) {
    console.error("Error fetching leagues:", error)
    throw error
  }
}

export const fetchMatches = async (league, season) => {
  try {
    const params = new URLSearchParams()
    if (league) params.append("league", league)
    if (season) params.append("season", season)

    const url = `${API_BASE_URL}/matches${params.toString() ? `?${params.toString()}` : ""}`
    const response = await fetch(url)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const data = await response.json()
    console.log("Matches data:", data)
    return data
  } catch (error) {
    console.error("Error fetching matches:", error)
    throw error
  }
}

export const fetchTeams = async (league, season) => {
  try {
    const params = new URLSearchParams()
    if (league) params.append("league", league)
    if (season) params.append("season", season)

    const url = `${API_BASE_URL}/teams${params.toString() ? `?${params.toString()}` : ""}`
    const response = await fetch(url)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const data = await response.json()
    console.log("Teams data:", data)
    return data
  } catch (error) {
    console.error("Error fetching teams:", error)
    throw error
  }
}
  export const fetchStandings = async (leagueId, season) => {
    try {
      const params = new URLSearchParams()
      if (leagueId) params.append("leagueId", leagueId)
      if (season) params.append("season", season)
  
      const url = `${API_BASE_URL}/standings${params.toString() ? `?${params.toString()}` : ""}`
      const response = await fetch(url)
  
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      console.log("Standings data:", data)
      return data
    } catch (error) {
      console.error("Error fetching standings:", error)
      throw error
    }
  }
