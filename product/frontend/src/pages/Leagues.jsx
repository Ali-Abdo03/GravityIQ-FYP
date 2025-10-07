import { useEffect, useState } from "react";

export default function Leagues() {
  const [leagues, setLeagues] = useState([]);

  useEffect(() => {
    // Later: fetch from backend API
    setLeagues([
      { id: 1, name: "Premier League", country: "England" },
      { id: 2, name: "La Liga", country: "Spain" },
      { id: 3, name: "Serie A", country: "Italy" },
    ]);
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-4xl font-bold text-blue-600 mb-6">Leagues</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {leagues.map((league) => (
          <div key={league.id} className="bg-white shadow-lg rounded-lg p-6 hover:shadow-2xl transition">
            <h3 className="text-2xl font-semibold">{league.name}</h3>
            <p className="text-gray-500 mt-2">Country: {league.country}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
