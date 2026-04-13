import axios from "axios";
import type { Movie } from "../types";

const BASE_URL = "http://localhost:3001";

export const getMovies = async (): Promise<Movie[]> => {
  const reponse = await axios.get<Movie[]>(`${BASE_URL}/movies`);
  return reponse.data;
};
