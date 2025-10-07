import { fetchLeaguesFromDB } from "../repositories/leaguesRepository.js";

export const getLeagues = async () => {
    const useAPI = false; // toggle to true later
    if (useAPI) {
        return await fetchLeaguesFromAPI();
    }
    return await fetchLeaguesFromDB();
};
