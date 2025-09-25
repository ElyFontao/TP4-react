markdown
# TP4 - Buscador de Personajes con React

Este proyecto es parte del Trabajo Práctico N°4 de la Diplomatura en Frontend. Consiste en una aplicación React que permite buscar personajes de la serie Rick and Morty, agregarlos a favoritos y gestionar la lista con persistencia en localStorage.

## 🚀 Funcionalidades

- 🔍 Búsqueda de personajes por nombre
- 📦 Límite de resultados configurables (1 a 20)
- ⭐ Agregar personajes a favoritos
- 🗑️ Eliminar personajes individuales o limpiar toda la lista
- 💾 Persistencia con localStorage
- 🎨 Estética mejorada con TailwindCSS
- ✅ Validaciones de formulario
- 🔄 Estado global con Context API

## 🧠 Hooks utilizados

- `useState` para manejar estados locales
- `useEffect` para cargar favoritos al iniciar
- `useContext` para compartir favoritos entre componentes

## 🧩 Estructura del proyecto

src/ ├── components/ │ ├── SearchForm.jsx │ ├── CharacterCard.jsx │ └── FavoritesList.jsx ├── context/ │ └── FavoritesContext.jsx ├── services/ │ └── api.js ├── utils/ │ └── localStorage.js ├── App.jsx ├── main.jsx └── index.css

Código

## 📦 Instalación

```bash
git clone https://github.com/ElyFontao/TP4-react.git
cd TP4-react
npm install
npm run dev
🌐 API utilizada
Rick and Morty API

🧑‍🏫 Autora
Ely Fontao —
