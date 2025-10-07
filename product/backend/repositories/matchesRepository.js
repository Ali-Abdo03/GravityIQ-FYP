import db from "../db.js";

export const fetchMatchesFromDB = async () => {
    const result = await db.query("SELECT * FROM matches");
    return result.rows;
};