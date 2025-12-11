import React, { useState, useEffect } from "react";
import axios from "axios";
import FixtureModal from "./FixtureModal";

const LeagueFixtures = ({ leagueId, teamId }) => {
  const [fixtures, setFixtures] = useState([]);
  const [selectedFixture, setSelectedFixture] = useState(null);

  useEffect(() => {
    if (leagueId && teamId) {
      axios.get(`https://v3.football.api-sports.io/fixtures`, {
        headers: { "x-apisports-key": "b2dfe5bd51f78ce50189e0443d68a619" },
        params: { league: leagueId, team: teamId, season: 2023 }
      })
      .then(res => setFixtures(res.data.response))
      .catch(err => console.error(err));
    }
  }, [leagueId, teamId]);

  const getResultColor = (match) => {
    const isHome = match.teams.home.id === teamId;
    const goalsFor = isHome ? match.goals.home : match.goals.away;
    const goalsAgainst = isHome ? match.goals.away : match.goals.home;

    if (goalsFor > goalsAgainst) return "text-green-400";
    if (goalsFor < goalsAgainst) return "text-red-400";
    return "text-white";
  };

  const sortedFixtures = [...fixtures].sort((a, b) => new Date(a.fixture.date) - new Date(b.fixture.date));

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-white mb-4">Fixtures</h2>
      <div className="space-y-4">
        {sortedFixtures.map((match, index) => {
          const isHome = match.teams.home.id === teamId;
          const resultColor = getResultColor(match);
          const date = new Date(match.fixture.date).toLocaleDateString();

          return (
            <div
              key={match.fixture.id}
              onClick={() => setSelectedFixture(match.fixture.id)}
              className={`bg-gray-800 border border-gray-700 rounded-lg p-4 flex flex-col items-center cursor-pointer hover:bg-gray-700 transition ${resultColor}`}
            >
              <div className="flex items-center space-x-4 justify-center mb-2">
                <img src={match.teams.home.logo} alt="Home" className="w-8 h-8 object-contain" />
                <span className="text-white text-sm font-semibold">{match.teams.home.name} (H)</span>
                <span className="text-white font-bold text-lg">
                  {match.goals.home} - {match.goals.away}
                </span>
                <span className="text-white text-sm font-semibold">{match.teams.away.name} (A)</span>
                <img src={match.teams.away.logo} alt="Away" className="w-8 h-8 object-contain" />
              </div>
              <div className="text-gray-400 text-sm">
                {date} — Gameweek {index + 1}
              </div>
            </div>
          );
        })}
      </div>

      {selectedFixture && (
        <FixtureModal fixtureId={selectedFixture} onClose={() => setSelectedFixture(null)} />
      )}
    </div>
  );
};

export default LeagueFixtures;
