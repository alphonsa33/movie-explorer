const API_KEY = "3b387dc";

export const fetchMovies = async (searchTerm) => {
  const response = await fetch(
    `https://www.omdbapi.com/?s=${searchTerm}&apikey=${API_KEY}`
  );

  const data = await response.json();
  return data.Search || [];
};