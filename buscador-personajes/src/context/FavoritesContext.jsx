import { createContext, useState, useEffect } from "react";
import { getFavorites, saveFavorite, removeFavorite } from "../utils/localStorage";

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const addFavorite = (character) => {
    saveFavorite(character);
    setFavorites(getFavorites());
  };

  const deleteFavorite = (id) => {
    removeFavorite(id);
    setFavorites(getFavorites());
  };

   const clearFavorites = () => {
    localStorage.removeItem("favorites");
    setFavorites([]);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, deleteFavorite, clearFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
}
