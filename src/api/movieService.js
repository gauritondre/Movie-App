import tmdbClient from "./apiClient";


export const getPopularMovies = async (pages = 3) => {
  let allMovies = [];
  for (let page = 1; page <= pages; page++) {
    const response = await tmdbClient.get("/movie/popular", { params: { page } });
    allMovies = [...allMovies, ...response.data.results];
  }
  return allMovies;
};