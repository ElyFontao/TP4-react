import { useState } from "react";
import SearchForm from "./components/SearchForm";
import CharacterCard from "./components/CharacterCard";
import FavoritesList from "./components/FavoritesList";
import { fetchCharacters } from "./services/api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (name, count) => {
    setLoading(true);
    try {
      const results = await fetchCharacters(name, count);
      setCharacters(results);
      toast.success("Personajes cargados con éxito");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-300 text-gray-800 p-6 font-sans">
      <h1 className="text-3xl font-bold text-center mb-4">Buscador de Personajes</h1>
      <SearchForm onSearch={handleSearch} />
      {loading ? (
        <p className="text-center mt-6">Cargando personajes...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {characters.map((char) => (
            <CharacterCard key={char.id} character={char} />
          ))}
        </div>
      )}
      <ToastContainer />
      <FavoritesList />
    </div>
  );
}

export default App;
