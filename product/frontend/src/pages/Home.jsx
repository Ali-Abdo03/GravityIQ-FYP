"use client"

import { useNavigate } from "react-router-dom"
import NeonButton from "../components/NeonButton"
import ParticlesBackground from "../components/ParticlesBackground"

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center px-6">
      <ParticlesBackground /> {/* Ambient motion */}
      <div className="absolute inset-0 bg-[url('/stadium.jpeg')] bg-cover bg-center opacity-20 -z-10" /> {/* Stadium background */}
      
      <h1 className="text-6xl md:text-7xl font-extrabold text-neonViolet drop-shadow-neon animate-float">
        GravitIQ
      </h1>
      <p className="mt-4 text-lg md:text-xl text-gray-300 font-medium">
        A new era of football data begins here.
      </p>
      <div className="mt-8">
        <NeonButton label="View Leagues" onClick={() => navigate("/leagues")} />
        <NeonButton label="Player Stats" onClick={() => navigate("/player-stats")} />
      </div>
    </div>
  )
}
