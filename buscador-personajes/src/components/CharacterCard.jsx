import { useState, useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import { toast } from "react-toastify";

export default function CharacterCard({ character }) {
  const { addFavorite, favorites } = useContext(FavoritesContext);
  const [showDetails, setShowDetails] = useState(false);

  const isFavorite = favorites.some((fav) => fav.id === character.id);

  const handleFavorite = () => {
    addFavorite(character);
    toast.success("Personaje agregado a favoritos");
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden p-4">
      <img src={character.image} alt={character.name} className="w-full h-56 object-cover rounded-md mb-2" />
      <h2 className="text-xl font-bold text-blue-700">{character.name}</h2>
      <p className="text-sm text-gray-600">Estado: {character.status}</p>
      <p className="text-sm text-gray-600">Género: {character.gender}</p>
      <button
        onClick={() => setShowDetails(!showDetails)}
        className="mt-2 text-sm text-blue-500 hover:underline"
      >
        {showDetails ? "Ocultar detalles" : "Ver más"}
      </button>

      {showDetails && (
        <div className="mt-2 text-sm text-gray-700">
          <p>Origen: {character.origin?.name || "Desconocido"}</p>
          <p>Ubicación actual: {character.location?.name || "No disponible"}</p>
          <p>Apariciones: {character.episode?.length || 0}</p>
        </div>
      )}

      {!isFavorite && (
        <button
          onClick={handleFavorite}
          className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md text-sm font-medium"
        >
          Agregar a Favoritos
        </button>
      )}
    </div>
  );
}
