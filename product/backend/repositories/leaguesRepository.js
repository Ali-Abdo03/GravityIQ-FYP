import db from "../db.js";

export const fetchLeaguesFromDB = async () => {
    const result = await db.query("SELECT * FROM leagues");
    return result.rows;
};
