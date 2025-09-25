import { useState } from "react";
import { toast } from "react-toastify";

export default function SearchForm({ onSearch }) {
  const [name, setName] = useState("");
  const [count, setCount] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Debes ingresar un nombre de personaje");
      return;
    }

    const num = parseInt(count);
    if (isNaN(num) || num < 1 || num > 20) {
      toast.error("La cantidad debe estar entre 1 y 20");
      return;
    }

    onSearch(name.trim(), num);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-lg shadow-md">
  <input
    type="text"
    placeholder="Nombre del personaje"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="border border-gray-300 p-2 rounded-md w-full md:w-1/2"
  />
  <input
    type="number"
    min="1"
    max="20"
    value={count}
    onChange={(e) => setCount(e.target.value)}
    className="border border-gray-300 p-2 rounded-md w-24"
  />
  <button
    type="submit"
    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
  >
    Buscar
  </button>
</form>

  );
}
