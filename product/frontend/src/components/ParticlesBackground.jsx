import { loadFull } from "tsparticles"
import { useCallback } from "react"
import Particles from "react-tsparticles"

export default function ParticlesBackground() {
  const init = useCallback(async (engine) => {
    await loadFull(engine)
  }, [])

  return (
    <Particles
      init={init}
      options={{
        fullScreen: { enable: true, zIndex: -10 },
        particles: {
          number: { value: 50 },
          color: { value: "#8b5cf6" },
          shape: { type: "circle" },
          opacity: { value: 0.3 },
          size: { value: 3 },
          move: { enable: true, speed: 1 },
        },
      }}
    />
  )
}
