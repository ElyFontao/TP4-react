export const getFavorites = () => {
  return JSON.parse(localStorage.getItem("favorites")) || [];
};

export const saveFavorite = (character) => {
  const favorites = getFavorites();
  const exists = favorites.some((fav) => fav.id === character.id);
  if (!exists) {
    localStorage.setItem("favorites", JSON.stringify([...favorites, character]));
  }
};

export const removeFavorite = (id) => {
  const favorites = getFavorites().filter((char) => char.id !== id);
  localStorage.setItem("favorites", JSON.stringify(favorites));
};
