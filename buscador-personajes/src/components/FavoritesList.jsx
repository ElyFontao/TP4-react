import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import { toast } from "react-toastify";

export default function FavoritesList() {
  const { favorites, deleteFavorite, clearFavorites } = useContext(FavoritesContext);

  return (
    <div className="mt-12">
      <h2 className="text-3xl font-bold mb-6 text-green-700 text-center">Personajes Favoritos</h2>

      {favorites.length === 0 ? (
        <p className="text-center text-gray-600 italic">No hay personajes favoritos aún.</p>
      ) : (
        <>
          <div className="flex justify-center mb-6">
           <button
  onClick={() => {
    const confirmDelete = window.confirm("¿Estás segura de que querés eliminar todos los favoritos?");
    if (confirmDelete) {
      clearFavorites();
      toast.info("Todos los favoritos fueron eliminados");
    }
  }}
  className="mb-6 bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-md font-medium"
>
  Limpiar todos los favoritos
</button>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {favorites.map((char) => (
              <div
                key={char.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
              >
                <img
                  src={char.image || "https://via.placeholder.com/300x300?text=Sin+Imagen"}
                  alt={char.name || "Personaje"}
                  className="w-full h-56 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-gray-800">{char.name || "Sin nombre"}</h3>
                  <p className="text-sm text-gray-600 mt-1">Especie: {char.species || "Desconocida"}</p>
                  <p className="text-sm text-gray-600">Ubicación: {char.location?.name || "No disponible"}</p>
                  <button
                    onClick={() => {
                      deleteFavorite(char.id);
                      toast.info("Personaje eliminado de favoritos");
                    }}
                    className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-md text-sm font-medium"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
