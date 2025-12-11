"use client"

import { useEffect, useState } from "react"
import { useLocation, useParams } from "react-router-dom"
import axios from "axios"
import LeagueFixtures from "../components/LeagueFixtures"

export default function LeagueDetails() {
  const { id } = useParams()
  const location = useLocation()
  const league = location.state?.league

  const [standings, setStandings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedTeam, setSelectedTeam] = useState(null)
  const [season, setSeason] = useState(2023)

  useEffect(() => {
    const fetchStandings = async () => {
      try {
        const res = await axios.get("https://v3.football.api-sports.io/standings", {
          headers: { "x-apisports-key": "b2dfe5bd51f78ce50189e0443d68a619" },
          params: { league: id, season }
        })
        setStandings(res.data.response[0]?.league?.standings[0] || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchStandings()
  }, [id, season])

  if (loading) return <div className="text-center text-white">Loading...</div>
  if (error) return <div className="text-red-400 text-center">Error: {error}</div>

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* League Info */}
      <div className="flex items-center space-x-6 mb-10">
        <img
          src={league?.league.logo || "/placeholder.svg"}
          alt={league?.league.name}
          className="w-20 h-20 object-contain drop-shadow-lg"
        />
        <div>
          <h1 className="text-4xl font-extrabold text-neonViolet tracking-wide">{league?.league.name}</h1>
          <p className="text-gray-400 text-lg">{league?.country.name}</p>
          <span className="inline-block mt-1 px-3 py-1 text-xs font-semibold bg-neonBlue/20 text-neonBlue rounded-full">
            {league?.league.type}
          </span>
        </div>
      </div>

      {/* Season Selector */}
      <div className="mb-8">
        <label className="text-white mr-3 font-medium">Season:</label>
        <select
          value={season}
          onChange={(e) => setSeason(Number(e.target.value))}
          className="bg-gray-900 text-white border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-neonBlue transition"
        >
          <option value={2023}>2023</option>
          <option value={2022}>2022</option>
          <option value={2021}>2021</option>
        </select>
      </div>

      {/* Standings Table */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">League Standings</h2>
        <div className="overflow-x-auto rounded-lg shadow-lg">
          <table className="min-w-full text-sm text-gray-300">
            <thead className="bg-gradient-to-r from-gray-800 to-gray-700 text-white">
              <tr>
                <th className="px-4 py-3 text-left">Pos</th>
                <th className="px-4 py-3 text-left">Team</th>
                <th className="px-4 py-3">P</th>
                <th className="px-4 py-3">W</th>
                <th className="px-4 py-3">L</th>
                <th className="px-4 py-3">GF</th>
                <th className="px-4 py-3">GA</th>
                <th className="px-4 py-3">GD</th>
                <th className="px-4 py-3">Pts</th>
              </tr>
            </thead>
            <tbody>
              {standings.map((row) => (
                <tr
                  key={row.team.id}
                  onClick={() => setSelectedTeam(row.team.id)}
                  className={`cursor-pointer transition hover:bg-gray-700/60 ${
                    selectedTeam === row.team.id ? "bg-neonBlue/20 border-l-4 border-neonBlue" : ""
                  }`}
                >
                  <td className="px-4 py-3 font-semibold">{row.rank}</td>
                  <td className="px-4 py-3 flex items-center space-x-3">
                    <img src={row.team.logo} alt={row.team.name} className="w-7 h-7 object-contain" />
                    <span className="text-white font-medium">{row.team.name}</span>
                  </td>
                  <td className="px-4 py-3 text-center">{row.all.played}</td>
                  <td className="px-4 py-3 text-center text-green-400 font-bold">{row.all.win}</td>
                  <td className="px-4 py-3 text-center text-red-400 font-bold">{row.all.lose}</td>
                  <td className="px-4 py-3 text-center">{row.all.goals.for}</td>
                  <td className="px-4 py-3 text-center">{row.all.goals.against}</td>
                  <td className="px-4 py-3 text-center">{row.goalsDiff}</td>
                  <td className="px-4 py-3 text-center font-extrabold text-neonBlue">{row.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Fixtures Section */}
      {selectedTeam && (
        <div className="animate-fadeIn">
          <LeagueFixtures leagueId={id} teamId={selectedTeam} />
        </div>
      )}
    </div>
  )
}
