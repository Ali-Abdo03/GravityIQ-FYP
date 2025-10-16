import db from "../db.js"

export const fetchLeaguesFromDB = async () => {
  const result = await db.query("SELECT * FROM leagues")
  return result.rows
}

export const insertLeague = async (league) => {
  const { id, name, type, logo, country_name, country_code } = league
  const result = await db.query(
    "INSERT INTO leagues (id, name, type, logo, country_name, country_code) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
    [id, name, type, logo, country_name, country_code],
  )
  return result.rows[0]
}
