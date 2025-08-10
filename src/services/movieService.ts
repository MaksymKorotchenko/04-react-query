import axios from "axios";
import type { Movie } from "../types/movie";

const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

interface GetMoviesResponse {
  results: Movie[];
  page: number;
  total_pages: number;
}

export const getMovies = async (
  searchQuery: string,
  page: number
): Promise<GetMoviesResponse> => {
  const response = await axios.get<GetMoviesResponse>(
    "https://api.themoviedb.org/3/search/movie",
    {
      params: { query: searchQuery, page },
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  return response.data;
};
