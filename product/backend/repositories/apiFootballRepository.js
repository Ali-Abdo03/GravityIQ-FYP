import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const apiFootball = axios.create({
  baseURL: process.env.API_FOOTBALL_BASE_URL,
  headers: {
    "x-apisports-key": process.env.API_FOOTBALL_KEY,
  },
});

export default apiFootball;
export const getMatches = async (league, season) => {
  const response = await apiFootball.get("/fixtures", {
    params: {
      league,
      season,
    },
  });
  return response.data;
};

