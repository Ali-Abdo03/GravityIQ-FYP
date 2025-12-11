import React, { useEffect, useState } from "react";
import axios from "axios";

const FixtureModal = ({ fixtureId, onClose }) => {
  const [details, setDetails] = useState(null);
  const [events, setEvents] = useState([]);
  const [lineups, setLineups] = useState([]);
  const [stats, setStats] = useState([]);
  const [tab, setTab] = useState("timeline");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const headers = { "x-apisports-key": "b2dfe5bd51f78ce50189e0443d68a619" };
        const [fixtureRes, eventsRes, lineupsRes, statsRes] = await Promise.all([
          axios.get(`https://v3.football.api-sports.io/fixtures`, { headers, params: { id: fixtureId } }),
          axios.get(`https://v3.football.api-sports.io/events`, { headers, params: { fixture: fixtureId } }),
          axios.get(`https://v3.football.api-sports.io/lineups`, { headers, params: { fixture: fixtureId } }),
          axios.get(`https://v3.football.api-sports.io/statistics`, { headers, params: { fixture: fixtureId } }),
        ]);
        setDetails(fixtureRes.data.response[0] || null);
        setEvents(eventsRes.data.response || []);
        setLineups(lineupsRes.data.response || []);
        setStats(statsRes.data.response || []);
      } catch (err) {
        console.error("Error fetching fixture details:", err);
      }
    };
    fetchData();
  }, [fixtureId]);

  if (!details) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
        <div className="bg-gray-900 rounded-lg p-6 w-full max-w-4xl">
          <button onClick={onClose} className="text-red-400 float-right">✕</button>
          <p className="text-gray-300">Loading fixture details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div className="bg-gray-900 rounded-lg p-6 w-full max-w-4xl overflow-y-auto max-h-[90vh]">
        <button onClick={onClose} className="text-red-400 float-right">✕</button>

        {/* Safe access with optional chaining */}
        <h2 className="text-2xl font-bold text-white mb-4">
          {details?.teams?.home?.name} {details?.goals?.home} - {details?.goals?.away} {details?.teams?.away?.name}
        </h2>

        {/* Tabs */}
        <div className="flex space-x-4 mb-4">
          {["timeline", "formations", "stats"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded ${tab === t ? "bg-neonBlue text-white" : "bg-gray-700 text-gray-300"}`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Timeline */}
        {tab === "timeline" && (
          <div className="space-y-2">
            {events.length > 0 ? (
              events.map((e, i) => (
                <div key={i} className="text-gray-300 text-sm">
                  {e.time?.elapsed}' — {e.player?.name} ({e.team?.name}) {e.detail}
                </div>
              ))
            ) : (
              <p className="text-gray-400">No timeline events available.</p>
            )}
          </div>
        )}

        {/* Formations */}
        {tab === "formations" && (
          <div className="grid grid-cols-2 gap-6 text-gray-300 text-sm">
            {lineups.length > 0 ? (
              lineups.map((team) => (
                <div key={team.team.id}>
                  <h3 className="text-lg font-bold text-white mb-2">{team.team.name}</h3>
                  <p>Manager: {team.coach?.name}</p>
                  <p>Formation: {team.formation}</p>
                  <p className="mt-2 font-semibold">Starting XI:</p>
                  <ul className="list-disc ml-4">
                    {team.startXI.map((p) => (
                      <li key={p.player.id}>{p.player.name}</li>
                    ))}
                  </ul>
                  <p className="mt-2 font-semibold">Substitutes:</p>
                  <ul className="list-disc ml-4">
                    {team.substitutes.map((p) => (
                      <li key={p.player.id}>{p.player.name}</li>
                    ))}
                  </ul>
                </div>
              ))
            ) : (
              <p className="text-gray-400">No lineup data available.</p>
            )}
          </div>
        )}

        {/* Stats */}
        {tab === "stats" && (
          <div className="grid grid-cols-2 gap-6 text-gray-300 text-sm">
            {stats.length > 0 ? (
              stats.map((team) => (
                <div key={team.team.id}>
                  <h3 className="text-lg font-bold text-white mb-2">{team.team.name}</h3>
                  <ul className="space-y-1">
                    {team.statistics.map((s, i) => (
                      <li key={i}>{s.type}: {s.value}</li>
                    ))}
                  </ul>
                </div>
              ))
            ) : (
              <p className="text-gray-400">No stats available.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FixtureModal;
