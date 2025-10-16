import db from "../db.js";

export const fetchTeamsFromDB = async (leagueId) => {
  let query = "SELECT * FROM teams";
  const params = [];

  if (leagueId) {
    query += " WHERE league_id = $1";
    params.push(leagueId);
  }

  const result = await db.query(query, params);
  return result.rows;
};

export const insertTeam = async (team) => {
  const { id, name, logo, country, league_id } = team;
  const result = await db.query(
    "INSERT INTO teams (id, name, logo, country, league_id) VALUES ($1, $2, $3, $4, $5) RETURNING *",
    [id, name, logo, country, league_id]
  );
  return result.rows[0];
};
