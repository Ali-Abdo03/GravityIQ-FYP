import Tilt from "react-parallax-tilt"

export default function TiltCard({ children }) {
  return (
    <Tilt
      glareEnable={true}
      glareMaxOpacity={0.3}
      scale={1.05}
      transitionSpeed={250}
      className="rounded-lg shadow-neon"
    >
      {children}
    </Tilt>
  )
}
