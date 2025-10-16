"use client"

import { useEffect, useState } from "react"
import { fetchTeams } from "../api"
import GlassCard from "../components/GlassCard"
import TiltCard from "../components/TiltCard"
import NeonButton from "../components/NeonButton"

export default function Teams() {
  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadTeams = async () => {
      try {
        const data = await fetchTeams()
        setTeams(data.response || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadTeams()
  }, [])

  if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin h-12 w-12 border-t-4 border-neonBlue rounded-full" /></div>
  if (error) return <div className="text-red-400 text-center py-4">Error: {error}</div>

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-neonViolet">Football Teams</h1>
        <NeonButton label="Matches" onClick={() => window.location.href = "/matches"} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.slice(0, 100).map((item) => (
          <TiltCard key={item.team.id}>
            <GlassCard>
              <div className="flex items-center space-x-4">
                <img src={item.team.logo || "/placeholder.svg"} alt={item.team.name} className="w-12 h-12 object-contain" />
                <div>
                  <h3 className="text-white font-semibold">{item.team.name}</h3>
                  <p className="text-gray-400 text-sm">{item.team.country}</p>
                  <span className="text-neonBlue text-xs">Founded: {item.team.founded || "N/A"}</span>
                </div>
              </div>
            </GlassCard>
          </TiltCard>
        ))}
      </div>
    </div>
  )
}
