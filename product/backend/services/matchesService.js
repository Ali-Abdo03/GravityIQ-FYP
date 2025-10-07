import { fetchMatchesFromDB } from "../repositories/matchesRepository.js";

export const getMatches = async () => {
    const useAPI = false;
    if (useAPI) {
        return await fetchMatchesFromAPI();
    }
    return await fetchMatchesFromDB();
};