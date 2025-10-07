import { useEffect, useState } from "react";

export default function Matches() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    // Later: fetch from backend API
    setMatches([
      { id: 1, home: "Manchester United", away: "Liverpool", date: "2025-10-10" },
      { id: 2, home: "Real Madrid", away: "Barcelona", date: "2025-10-12" },
      { id: 3, home: "Juventus", away: "Inter Milan", date: "2025-10-15" },
    ]);
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-4xl font-bold text-blue-600 mb-6">Matches</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {matches.map((match) => (
          <div key={match.id} className="bg-white shadow-lg rounded-lg p-6 hover:shadow-2xl transition">
            <h3 className="text-2xl font-semibold">{match.home} vs {match.away}</h3>
            <p className="text-gray-500 mt-2">Date: {match.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
