// scripts/fetch-players.js
// Run this script once to generate the player database
// Usage: node scripts/fetch-players.js

const fs = require('fs');
const path = require('path');

const API_KEY = 'b2dfe5bd51f78ce50189e0443d68a619';
const topLeagueIds = [39, 140, 78, 135, 61];
const OUTPUT_FILE = path.join(__dirname, '../data/players.json');

const normalize = (str) =>
  str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

async function fetchAllPlayers() {
  const allPlayers = [];
  let totalRequests = 0;

  console.log('Starting to fetch players from API-Sports...\n');

  for (const leagueId of topLeagueIds) {
    console.log(`Fetching League ID: ${leagueId}`);
    let page = 1;
    let hasMorePages = true;

    while (hasMorePages) {
      try {
        const url = `https://v3.football.api-sports.io/players?league=${leagueId}&season=2023&page=${page}`;
        const response = await fetch(url, {
          headers: { 'x-apisports-key': API_KEY }
        });

        totalRequests++;
        const data = await response.json();

        if (data.response && data.response.length > 0) {
          const players = data.response.map(p => ({
            id: p.player.id,
            name: normalize(p.player.name),
            displayName: p.player.name,
            photo: p.player.photo,
            team: p.statistics[0]?.team?.name || 'Unknown',
            teamLogo: p.statistics[0]?.team?.logo,
            league: p.statistics[0]?.league?.name || 'Unknown',
            nationality: p.player.nationality,
            age: p.player.age,
            position: p.statistics[0]?.games?.position || 'Unknown',
            height: p.player.height,
            weight: p.player.weight
          }));

          allPlayers.push(...players);
          console.log(`  Page ${page}: Added ${players.length} players`);
        }

        // Check pagination
        if (data.paging && page < data.paging.total) {
          page++;
          // Rate limiting: wait 2 seconds between requests
          console.log(`  Waiting 2 seconds before next request...`);
          await new Promise(resolve => setTimeout(resolve, 2000));
        } else {
          hasMorePages = false;
          console.log(`  ✓ Completed League ${leagueId}\n`);
        }

      } catch (error) {
        console.error(`  ✗ Error on league ${leagueId}, page ${page}:`, error.message);
        hasMorePages = false;
      }
    }
  }

  // Remove duplicates
  const uniquePlayers = allPlayers.filter((player, index, self) =>
    index === self.findIndex(p => p.id === player.id)
  );

  console.log('\n========================================');
  console.log(`Total API Requests Made: ${totalRequests}`);
  console.log(`Total Players Fetched: ${allPlayers.length}`);
  console.log(`Unique Players: ${uniquePlayers.length}`);
  console.log('========================================\n');

  // Create data directory if it doesn't exist
  const dataDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  // Save to JSON file
  fs.writeFileSync(
    OUTPUT_FILE,
    JSON.stringify({
      lastUpdated: new Date().toISOString(),
      totalPlayers: uniquePlayers.length,
      players: uniquePlayers
    }, null, 2)
  );

  console.log(`✓ Players saved to: ${OUTPUT_FILE}`);
  console.log(`✓ File size: ${(fs.statSync(OUTPUT_FILE).size / 1024 / 1024).toFixed(2)} MB`);
}

fetchAllPlayers().catch(console.error);