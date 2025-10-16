"use client"

import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { fetchLeagues } from "../api"
import GlassCard from "../components/GlassCard"
import TiltCard from "../components/TiltCard"
import NeonButton from "../components/NeonButton"

export default function Leagues() {
  const [leagues, setLeagues] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadLeagues = async () => {
      try {
        const data = await fetchLeagues()
        setLeagues(data.response || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadLeagues()
  }, [])

  if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin h-12 w-12 border-t-4 border-neonBlue rounded-full" /></div>
  if (error) return <div className="text-red-400 text-center py-4">Error: {error}</div>

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-neonViolet">Football Leagues</h1>
        <NeonButton label="Home" onClick={() => window.location.href = "/"} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {leagues.map((item) => (
          <Link key={item.league.id} to={`/leagues/${item.league.id}`} state={{ league: item }}>
            <TiltCard>
              <GlassCard>
                <div className="flex items-center space-x-4">
                  <img src={item.league.logo || "/placeholder.svg"} alt={item.league.name} className="w-12 h-12 object-contain" />
                  <div>
                    <h3 className="text-white font-semibold">{item.league.name}</h3>
                    <p className="text-gray-400 text-sm">{item.country.name}</p>
                    <span className="text-neonBlue text-xs">{item.league.type}</span>
                  </div>
                </div>
              </GlassCard>
            </TiltCard>
          </Link>
        ))}
      </div>
    </div>
  )
}
