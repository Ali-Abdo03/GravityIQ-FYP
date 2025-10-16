"use client"

import { useEffect, useState } from "react"
import { fetchMatches } from "../api"
import GlassCard from "../components/GlassCard"
import TiltCard from "../components/TiltCard"
import NeonButton from "../components/NeonButton"

export default function Matches() {
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadMatches = async () => {
      try {
        const data = await fetchMatches()
        setMatches(data.response || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadMatches()
  }, [])

  if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin h-12 w-12 border-t-4 border-neonBlue rounded-full" /></div>
  if (error) return <div className="text-red-400 text-center py-4">Error: {error}</div>

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-neonViolet">Football Matches</h1>
        <NeonButton label="Teams" onClick={() => window.location.href = "/teams"} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {matches.slice(0, 50).map((match) => (
          <TiltCard key={match.fixture.id}>
            <GlassCard>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                  <img src={match.teams.home.logo || "/placeholder.svg"} alt={match.teams.home.name} className="w-10 h-10 object-contain" />
                  <span className="text-white font-semibold">{match.teams.home.name}</span>
                </div>
                <div className="text-center px-4">
                  <div className="text-neonBlue font-bold text-lg">{match.goals.home ?? "-"} : {match.goals.away ?? "-"}</div>
                  <div className="text-gray-400 text-xs">{match.fixture.status.short}</div>
                </div>
                <div className="flex items-center space-x-3 flex-1 justify-end">
                  <span className="text-white font-semibold">{match.teams.away.name}</span>
                  <img src={match.teams.away.logo || "/placeholder.svg"} alt={match.teams.away.name} className="w-10 h-10 object-contain" />
                </div>
              </div>
              <div className="mt-2 text-gray-400 text-sm text-center">
                {new Date(match.fixture.date).toLocaleDateString()} – {match.league.name}
              </div>
            </GlassCard>
          </TiltCard>
        ))}
      </div>
    </div>
  )
}
