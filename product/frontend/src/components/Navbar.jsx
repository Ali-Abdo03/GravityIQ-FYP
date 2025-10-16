import { Link, useLocation } from "react-router-dom"

export default function Navbar() {
  const location = useLocation()

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/leagues", label: "Leagues" },
  ]

  return (
    <nav className="bg-darkBg border-b border-neonViolet shadow-neon sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-3xl font-bold text-neonViolet tracking-widest hover:text-neonBlue transition">
        GRAVITY<span className="text-white">IQ</span>
      </Link>
      <div className="flex space-x-6">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`relative px-3 py-2 text-gray-300 hover:text-neonBlue transition ${
              location.pathname === item.to ? "text-neonViolet underline" : ""
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  </nav>
  )
}
