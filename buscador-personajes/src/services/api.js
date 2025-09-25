import axios from "axios";

const API_URL = "https://rickandmortyapi.com/api/character/";

export const fetchCharacters = async (name, count) => {
  try {
    const response = await axios.get(`${API_URL}?name=${name}`);
    const results = response.data.results || [];
    return results.slice(0, count);
  } catch (error) {
    throw new Error("No se encontraron personajes con ese nombre.");
  }
};
