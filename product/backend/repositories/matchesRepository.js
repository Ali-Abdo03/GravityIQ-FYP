import db from "../db.js"

export const fetchMatchesFromDB = async (leagueId) => {
  let query = "SELECT * FROM matches"
  const params = []

  if (leagueId) {
    query += " WHERE league_id = $1"
    params.push(leagueId)
  }

  const result = await db.query(query, params)
  return result.rows
}

export const insertMatch = async (match) => {
  const { id, league_id, home_team, away_team, date, status } = match
  const result = await db.query(
    "INSERT INTO matches (id, league_id, home_team, away_team, date, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
    [id, league_id, home_team, away_team, date, status],
  )
  return result.rows[0]
}