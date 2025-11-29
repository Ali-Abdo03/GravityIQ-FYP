"use client"

import { useState } from "react"
import GlassCard from "../components/GlassCard"
import NeonButton from "../components/NeonButton"
import PositionMap from "../components/PositionMap"

// Charts
import { Radar } from "react-chartjs-2"
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js"

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
)

const topLeagues = [
  { id: 39, name: "Premier League" },
  { id: 140, name: "La Liga" },
  { id: 78, name: "Bundesliga" },
  { id: 135, name: "Serie A" },
  { id: 61, name: "Ligue 1" }
]

// --- Helpers ---
const normalize = (value, max) => {
  const v = Number.isFinite(value) ? value : 0
  const m = max > 0 ? max : 1
  return Math.max(0, Math.min(100, Math.round((v / m) * 100)))
}

const safe = (obj, path, fallback = 0) => {
  try {
    const val = path.split(".").reduce((acc, k) => acc?.[k], obj)
    return Number.isFinite(val) ? val : fallback
  } catch {
    return fallback
  }
}

const computeRadarMetricsFromStat = (stat) => {
  const minutes = safe(stat, "games.minutes", 0)
  const shotsTotal = safe(stat, "shots.total", 0)
  const assists = safe(stat, "goals.assists", 0)
  const keyPasses = safe(stat, "passes.key", 0)
  const dribblesSuccess = safe(stat, "dribbles.success", 0)
  const duelsWon = safe(stat, "duels.won", 0)
  const duelsTotal = safe(stat, "duels.total", 0)

  const xgProxy = safe(stat, "goals.total", 0) * 0.5
  const xaProxy = assists * 0.6

  const dribblesPer90 = minutes > 0 ? (dribblesSuccess / minutes) * 90 : 0
  const duelsWinPct = duelsTotal > 0 ? (duelsWon / duelsTotal) * 100 : 0

  return {
    shots: normalize(shotsTotal, 100),
    xg: normalize(xgProxy, 25),
    xa: normalize(xaProxy, 20),
    chances: normalize(keyPasses + assists, 60),
    keyPasses: normalize(keyPasses, 60),
    dribbles: normalize(dribblesPer90, 12),
    duels: normalize(duelsWinPct, 100)
  }
}

const RadarCard = ({ metrics, title = "Trait comparison" }) => {
  const data = {
    labels: [
      "Shot attempts",
      "xG (proxy)",
      "xA (proxy)",
      "Chances created",
      "Key passes",
      "Dribbles per 90",
      "Duels won %",
    ],
    datasets: [
      {
        label: "Percentile",
        data: [
          metrics.shots,
          metrics.xg,
          metrics.xa,
          metrics.chances,
          metrics.keyPasses,
          metrics.dribbles,
          metrics.duels,
        ],
        backgroundColor: "rgba(147, 51, 234, 0.25)",
        borderColor: "#9333EA",
        pointBackgroundColor: "#9333EA",
        pointBorderColor: "#fff",
        borderWidth: 2,
      },
    ],
  }

  const options = {
    responsive: true,
    scales: {
      r: {
        suggestedMin: 0,
        suggestedMax: 100,
        angleLines: { color: "#374151" },
        grid: { color: "#374151" },
        pointLabels: { color: "#e5e7eb", font: { size: 11 } },
        ticks: { display: false },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${ctx.parsed}%` } },
    },
  }

  return (
    <div className="p-4 bg-darkBg rounded-md border border-neonViolet">
      <h3 className="text-white text-sm mb-3">{title}</h3>
      <div className="w-72 h-72 mx-auto">
        <Radar data={data} options={options} />
      </div>
    </div>
  )
}

export default function PlayerStats() {
  const [query, setQuery] = useState("")
  const [selectedLeague, setSelectedLeague] = useState("")
  const [suggestions, setSuggestions] = useState([])
  const [playerData, setPlayerData] = useState(null)
  const [fixtures, setFixtures] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchTimeout, setSearchTimeout] = useState(null)

  // --- Fetch player stats ---
  const fetchPlayerStats = async () => {
    if (!query || !selectedLeague) {
      setError("Please enter a player name and select a league.")
      return
    }

    setLoading(true)
    setError(null)

    try {
      const res = await fetch(
        `https://v3.football.api-sports.io/players?search=${encodeURIComponent(query)}&season=2023&league=${selectedLeague}`,
        { headers: { "x-apisports-key": "b2dfe5bd51f78ce50189e0443d68a619"  }}
      )
      const data = await res.json()
      const player = data.response[0]
      if (!player) throw new Error("Player not found in selected league.")

      const playerId = player.player.id
      const allStats = []

      for (let season = 2015; season <= 2023; season++) {
        const resSeason = await fetch(
          `https://v3.football.api-sports.io/players?id=${playerId}&season=${season}`,
          { headers: { "x-apisports-key": "b2dfe5bd51f78ce50189e0443d68a619"  }}
        )
        const seasonData = await resSeason.json()
        if (seasonData.response.length > 0) {
          allStats.push(...seasonData.response[0].statistics)
        }
        await new Promise((resolve) => setTimeout(resolve, 600))
      }

      setPlayerData({ player: player.player, stats: allStats })
    } catch (err) {
      setError(err.message || "Failed to fetch player data.")
    } finally {
      setLoading(false)
    }
  }

  // --- Fetch league fixtures ---
  const fetchLeagueFixtures = async (leagueId, season = 2023) => {
    try {
      const res = await fetch(
        `https://v3.football.api-sports.io/fixtures?league=${leagueId}&season=${season}`,
        { headers: { "x-apisports-key": "b2dfe5bd51f78ce50189e0443d68a619" }}
      )
      const data = await res.json()
      setFixtures(data.response)
    } catch (err) {
      console.error("Error fetching fixtures:", err)
    }
  }

  // --- Suggestions ---
  const fetchSuggestions = async (q) => {
    if (q.length < 3) {
      setSuggestions([])
      return
    }
    try {
      const res = await fetch(
        `https://v3.football.api-sports.io/players?search=${encodeURIComponent(q)}&season=2023`,
        { headers: { "x-apisports-key": "b2dfe5bd51f78ce50189e0443d68a619"  }}
      )
      const data = await res.json()
      if (data.response && Array.isArray(data.response)) {
        const mapped = data.response.slice(0, 10).map(p => ({
          id: p.player.id,
          name: p.player.name,
          photo: p.player.photo
        }))
        setSuggestions(mapped)
      } else {
        setSuggestions([])
      }
    } catch (err) {
      console.error("Error fetching suggestions:", err)
      setSuggestions([])
    }
  }

  // --- Derived values ---
  const latestStat = playerData?.stats?.slice()?.sort((a, b) => (b.league?.season ?? 0) - (a.league?.season ?? 0))[0]
  const radarMetrics = latestStat ? computeRadarMetricsFromStat(latestStat) : null
  const playerRole = latestStat?.games?.position || null
  const groupedStats = playerData?.stats?.reduce((acc, stat) => {
    const key = stat.league?.name || "Unknown League"
    if (!acc[key]) acc[key] = []
    acc[key].push(stat)
    return acc
  }, {})

  const groupedFixtures = fixtures.reduce((acc, f) => {
    const round = f.league?.round || "Unknown Round"
    if (!acc[round]) acc[round] = []
    acc[round].push(f)
    return acc
  }, {})
  
  
    return (
      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Search bar */}
        <div className="relative flex flex-col md:flex-row items-center gap-4 mb-8">
          <div className="relative flex-1 w-full">
            <input
              type="text"
              value={query}
              onChange={(e) => {
                const value = e.target.value
                setQuery(value)
                if (searchTimeout) clearTimeout(searchTimeout)
                const timeout = setTimeout(() => {
                  fetchSuggestions(value)
                }, 300)
                setSearchTimeout(timeout)
              }}
              placeholder="Search player by name..."
              className="w-full px-4 py-2 rounded-md bg-darkBg text-white border border-neonViolet focus:outline-none"
            />
  
            {/* Suggestions dropdown */}
            {suggestions.length > 0 && (
              <div className="absolute top-full left-0 mt-2 w-full bg-black border border-purple-800 rounded-md max-h-60 overflow-y-auto z-50 shadow-xl">
                {suggestions.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => {
                      setQuery(s.name)
                      setSuggestions([])
                    }}
                    className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-purple-900 transition-colors"
                  >
                    <img src={s.photo} alt={s.name} className="w-8 h-8 rounded-full object-cover" />
                    <span className="text-white text-sm">{s.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
  
          <select
            value={selectedLeague}
            onChange={(e) => {
              setSelectedLeague(e.target.value)
              fetchLeagueFixtures(e.target.value) // fetch fixtures when league is chosen
            }}
            className="px-4 py-2 rounded-md bg-darkBg text-white border border-neonViolet"
          >
            <option value="">Select League</option>
            {topLeagues.map(league => (
              <option key={league.id} value={league.id}>{league.name}</option>
            ))}
          </select>
  
          <NeonButton label="Search" onClick={fetchPlayerStats} />
        </div>
  
        {/* Loading / error */}
        {loading && <div className="text-center text-neonBlue">Loading player stats...</div>}
        {error && <div className="text-center text-red-400">{error}</div>}
  
        {/* Player data */}
        {playerData && (
          <GlassCard>
            <div className="flex items-center space-x-4 mb-4">
              <img
                src={playerData.player.photo}
                alt={playerData.player.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h2 className="text-2xl font-bold text-neonViolet">{playerData.player.name}</h2>
                <p className="text-gray-400 text-sm">Position: {playerData.player.position}</p>
                <p className="text-gray-400 text-sm">Nationality: {playerData.player.nationality}</p>
              </div>
            </div>
  
            {/* Position Map */}
            <div className="mt-6">
              <h3 className="text-xl font-bold text-neonViolet mb-2">Position Map</h3>
              <PositionMap role={playerRole} />
            </div>
  
            {/* Radar chart */}
            {radarMetrics && (
              <div className="mt-4">
                <RadarCard
                  metrics={radarMetrics}
                  title={`Traits • ${latestStat?.league?.name} ${latestStat?.league?.season}`}
                />
              </div>
            )}
  
            {/* Grouped stats by tournament */}
            <div className="mt-6">
              {Object.entries(groupedStats).map(([leagueName, stats]) => (
                <div key={leagueName} className="mb-6 p-4 bg-darkBg rounded-md border border-neonViolet">
                  <h3 className="text-xl font-bold text-neonViolet mb-2">{leagueName}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {stats
                      .sort((a, b) => b.league.season - a.league.season)
                      .map((stat, index) => (
                        <div key={index} className="bg-white/5 p-4 rounded-md border border-white/10">
                          <h4 className="text-neonBlue font-semibold mb-2">
                            Season {stat.league.season}
                          </h4>
                          <p className="text-sm text-gray-300">Appearances: {stat.games?.appearances ?? 0}</p>
                          <p className="text-sm text-gray-300">Rating: {stat.games?.rating ?? "N/A"}</p>
                          <p className="text-sm text-gray-300">Goals: {stat.goals?.total ?? 0}</p>
                          <p className="text-sm text-gray-300">Assists: {stat.goals?.assists ?? 0}</p>
                          <p className="text-sm text-gray-300">Yellow Cards: {stat.cards?.yellow ?? 0}</p>
                          <p className="text-sm text-gray-300">Red Cards: {stat.cards?.red ?? 0}</p>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
  
            {/* Career Totals */}
            <div className="mt-6 p-4 bg-darkBg rounded-md border border-neonViolet">
              <h3 className="text-xl font-bold text-neonViolet mb-2">Career Totals</h3>
              {(() => {
                const totals = playerData.stats.reduce((acc, stat) => {
                  acc.goals += stat.goals?.total || 0
                  acc.assists += stat.goals?.assists || 0
                  acc.yellow += stat.cards?.yellow || 0
                  acc.red += stat.cards?.red || 0
                  acc.cleanSheets += stat.goals?.clean_sheets || 0
                  acc.ratingSum += parseFloat(stat.games?.rating) || 0
                  acc.games += stat.games?.appearances || 0
                  return acc
                }, { goals:0, assists:0, yellow:0, red:0, cleanSheets:0, ratingSum:0, games:0 })
                const avgRating = totals.games > 0 ? (totals.ratingSum / totals.games).toFixed(2) : "N/A"
                return (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-gray-300">
                    <p>Games: {totals.games}</p>
                    <p>Goals: {totals.goals}</p>
                    <p>Assists: {totals.assists}</p>
                    <p>Yellow Cards: {totals.yellow}</p>
                    <p>Red Cards: {totals.red}</p>
                    <p>Clean Sheets: {totals.cleanSheets}</p>
                    <p>Avg Rating: {avgRating}</p>
                  </div>
                )
              })()}
            </div>
          </GlassCard>
        )}
  
             {/* League Fixtures */}
      {fixtures.length > 0 && (
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-neonViolet mb-4">League Fixtures</h2>
          {Object.entries(groupedFixtures).map(([round, matches]) => (
            <div key={round} className="mb-6 p-4 bg-darkBg rounded-md border border-neonViolet">
              <h3 className="text-xl font-bold text-neonViolet mb-2">{round}</h3>
              <div className="space-y-4">
                {matches.map(m => (
                  <div key={m.fixture.id} className="bg-white/5 p-4 rounded-md border border-white/10">
                    <h4 className="text-neonBlue font-semibold mb-2">
                      {m.teams.home.name} {m.goals.home} - {m.goals.away} {m.teams.away.name}
                    </h4>
                    <p className="text-sm text-gray-300">
                      Date: {new Date(m.fixture.date).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    )}