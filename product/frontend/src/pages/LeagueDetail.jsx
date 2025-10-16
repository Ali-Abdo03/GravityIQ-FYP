"use client"

import { useEffect, useState } from "react"
import { useParams, useLocation, useNavigate } from "react-router-dom"
import { fetchStandings, fetchMatches } from "../api"

export default function LeagueDetail() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const league = location.state?.league

  const [standings, setStandings] = useState([])
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [season, setSeason] = useState("2025")
  const [availableSeasons, setAvailableSeasons] = useState([])
  const [matchFilter, setMatchFilter] = useState("upcoming")
  const [teams, setTeams] = useState([])

  // 🟦 Generate list of seasons (2010 → current)
  useEffect(() => {
    const currentYear = new Date().getFullYear()
    const startYear = 2010
    const years = []
    for (let y = currentYear; y >= startYear; y--) {
      years.push(String(y))
    }
    setAvailableSeasons(years)
  }, [])

  // 🟦 Fetch standings & matches
  useEffect(() => {
    const loadLeagueData = async () => {
      try {
        setLoading(true)
        setError(null)

        const [standingsData, matchesData] = await Promise.all([
          fetchStandings(id, season),
          fetchMatches(id, season),
        ])

        console.log(`[v0] Standings for ${season}:`, standingsData)
        console.log(`[v0] Matches for ${season}:`, matchesData)

        // If standings are empty, fallback to previous season
        if (!standingsData.response || standingsData.response.length === 0) {
          const fallback = String(Number(season) - 1)
          console.warn(`⚠️ No data for ${season}. Trying fallback season ${fallback}...`)
          const [fallbackStandings, fallbackMatches] = await Promise.all([
            fetchStandings(id, fallback),
            fetchMatches(id, fallback),
          ])
          if (fallbackStandings.response?.length > 0) {
            setStandings(fallbackStandings.response[0].league.standings[0] || [])
            setTeams(fallbackStandings.response[0].league.standings[0].map((s) => s.team) || [])
            setMatches(fallbackMatches.response || [])
            setSeason(fallback)
          } else {
            setStandings([])
            setTeams([])
            setMatches([])
          }
        } else {
          setStandings(standingsData.response[0].league.standings[0] || [])
          setTeams(standingsData.response[0].league.standings[0].map((s) => s.team) || [])
          setMatches(matchesData.response || [])
        }
      } catch (err) {
        console.error("[v0] Error loading league data:", err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadLeagueData()
  }, [id, season])

  // 🟩 Filter matches by upcoming/past
  const filteredMatches = matches
    .filter((match) => {
      const matchDate = new Date(match.fixture.date)
      const now = new Date()
      return matchFilter === "upcoming" ? matchDate >= now : matchDate < now
    })
    .sort((a, b) => {
      const dateA = new Date(a.fixture.date)
      const dateB = new Date(b.fixture.date)
      return matchFilter === "upcoming" ? dateA - dateB : dateB - dateA
    })

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-red-900/20 border border-red-500 text-red-400 px-4 py-3 rounded">
          Error: {error}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <button onClick={() => navigate("/leagues")} className="text-blue-400 hover:text-blue-300 transition">
          ← Back to Leagues
        </button>
      </div>

      {league && (
        <div className="flex items-center space-x-4 mb-8">
          <img
            src={league.league.logo || "/placeholder.svg"}
            alt={league.league.name}
            className="w-16 h-16 object-contain"
          />
          <div>
            <h1 className="text-3xl font-bold text-blue-400">{league.league.name}</h1>
            <p className="text-gray-400">{league.country.name}</p>
          </div>
        </div>
      )}

      {/* 🟢 Dynamic Season Selector */}
      <div className="mb-6">
        <label className="text-gray-400 mr-2">Season:</label>
        <select
          value={season}
          onChange={(e) => setSeason(e.target.value)}
          className="bg-gray-800 text-white border border-gray-700 rounded px-3 py-2"
        >
          <option value="2025">Current (2025/2026)</option>
          {availableSeasons.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {/* League Table */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-4">League Table</h2>
        <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-900">
              <tr className="text-left text-gray-400 text-sm">
                <th className="p-3">Pos</th>
                <th className="p-3">Team</th>
                <th className="p-3 text-center">P</th>
                <th className="p-3 text-center">W</th>
                <th className="p-3 text-center">D</th>
                <th className="p-3 text-center">L</th>
                <th className="p-3 text-center">GF</th>
                <th className="p-3 text-center">GA</th>
                <th className="p-3 text-center">GD</th>
                <th className="p-3 text-center">Pts</th>
              </tr>
            </thead>
            <tbody>
              {standings.length > 0 ? (
                standings.map((standing) => (
                  <tr key={standing.team.id} className="border-t border-gray-700 hover:bg-gray-750 transition">
                    <td className="p-3 text-white font-semibold">{standing.rank}</td>
                    <td className="p-3">
                      <div className="flex items-center space-x-3">
                        <img
                          src={standing.team.logo || "/placeholder.svg"}
                          alt={standing.team.name}
                          className="w-6 h-6 object-contain"
                        />
                        <span className="text-white">{standing.team.name}</span>
                      </div>
                    </td>
                    <td className="p-3 text-center text-gray-300">{standing.all.played}</td>
                    <td className="p-3 text-center text-green-400">{standing.all.win}</td>
                    <td className="p-3 text-center text-gray-400">{standing.all.draw}</td>
                    <td className="p-3 text-center text-red-400">{standing.all.lose}</td>
                    <td className="p-3 text-center text-gray-300">{standing.all.goals.for}</td>
                    <td className="p-3 text-center text-gray-300">{standing.all.goals.against}</td>
                    <td className="p-3 text-center text-gray-300">{standing.goalsDiff}</td>
                    <td className="p-3 text-center text-blue-400 font-bold">{standing.points}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" className="p-4 text-center text-gray-500">
                    No standings data available for this season.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Teams Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-4">Teams ({teams.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {teams.map((team) => (
            <div
              key={team.id}
              className="bg-gray-800 border border-gray-700 rounded-lg p-4 hover:border-blue-500 transition"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={team.logo || "/placeholder.svg"}
                  alt={team.name}
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <h3 className="text-white font-semibold">{team.name}</h3>
                  <p className="text-gray-400 text-sm">Founded: {team.founded || "N/A"}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Matches Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">Matches</h2>
          <div className="flex space-x-2">
            <button
              onClick={() => setMatchFilter("upcoming")}
              className={`px-4 py-2 rounded transition ${
                matchFilter === "upcoming" ? "bg-blue-500 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setMatchFilter("past")}
              className={`px-4 py-2 rounded transition ${
                matchFilter === "past" ? "bg-blue-500 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              Past
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredMatches.slice(0, 20).map((match) => (
            <div key={match.fixture.id} className="bg-gray-800 border border-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <img
                    src={match.teams.home.logo || "/placeholder.svg"}
                    alt={match.teams.home.name}
                    className="w-8 h-8 object-contain"
                  />
                  <span className="text-white font-semibold">{match.teams.home.name}</span>
                </div>

                <div className="text-center px-4">
                  {match.fixture.status.short === "FT" ? (
                    <div className="text-white font-bold">
                      {match.goals.home} - {match.goals.away}
                    </div>
                  ) : (
                    <div className="text-gray-400 text-sm">{new Date(match.fixture.date).toLocaleDateString()}</div>
                  )}
                  <div className="text-gray-500 text-xs">{match.fixture.status.long}</div>
                </div>

                <div className="flex items-center space-x-4 flex-1 justify-end">
                  <span className="text-white font-semibold">{match.teams.away.name}</span>
                  <img
                    src={match.teams.away.logo || "/placeholder.svg"}
                    alt={match.teams.away.name}
                    className="w-8 h-8 object-contain"
                  />
                </div>
              </div>
            </div>
          ))}
          {filteredMatches.length === 0 && (
            <div className="text-center text-gray-500 py-6">No matches found for this season.</div>
          )}
        </div>
      </div>
    </div>
  )
}
