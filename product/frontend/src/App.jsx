import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Leagues from "./pages/Leagues"
import Matches from "./pages/Matches"
import Teams from "./pages/Teams"
import LeagueDetail from "./pages/LeagueDetail"
import Background from "./components/Background"
import PlayerStats from "./pages/PlayerStats"

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-gray-950 text-gray-100 flex flex-col overflow-hidden">
        <Background /> {/* ✅ Renders behind everything */}
        <Navbar />
        <main className="flex-1 relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/leagues" element={<Leagues />} />
            <Route path="/leagues/:id" element={<LeagueDetail />} />
            <Route path="/matches" element={<Matches />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/player-stats" element={<PlayerStats/>}/>
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
