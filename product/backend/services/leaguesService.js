import apiFootball from "../repositories/apiFootballRepository.js";

export const getAllLeagues = async () => {
  try {
    const response = await apiFootball.get("/leagues");
    return response.data;
  } catch (error) {
    console.error("Error fetching leagues:", error.response?.status, error.response?.data);
    throw error;
  }
};
