export default function GlassCard({ children }) {
    return (
      <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-neon p-6 border border-white/10 hover:scale-105 transition-transform">
        {children}
      </div>
    )
  }
  