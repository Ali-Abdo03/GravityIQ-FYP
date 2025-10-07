import pool from "../db.js"; // make sure this points to your DB connection

export const getAllTeamsRepository = async () => {
    const result = await pool.query(
        `SELECT t.team_id, t.name AS team_name, t.short_name, l.name AS league_name
         FROM teams t
         JOIN leagues l ON t.league_id = l.league_id`
    );
    return result.rows;
};

export const getTeamsByLeagueRepository = async (leagueId) => {
    const result = await pool.query(
        `SELECT t.team_id, t.name AS team_name, t.short_name, l.name AS league_name
         FROM teams t
         JOIN leagues l ON t.league_id = l.league_id
         WHERE l.league_id = $1`,
        [leagueId]
    );
    return result.rows;
};
