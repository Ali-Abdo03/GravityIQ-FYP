import { useEffect, useState } from "react";

export default function Teams() {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    // Later: fetch from backend API
    setTeams([
      { id: 1, name: "Manchester United", league: "Premier League" },
      { id: 2, name: "Real Madrid", league: "La Liga" },
      { id: 3, name: "Juventus", league: "Serie A" },
    ]);
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-4xl font-bold text-blue-600 mb-6">Teams</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {teams.map((team) => (
          <div key={team.id} className="bg-white shadow-lg rounded-lg p-6 hover:shadow-2xl transition">
            <h3 className="text-2xl font-semibold">{team.name}</h3>
            <p className="text-gray-500 mt-2">League: {team.league}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
