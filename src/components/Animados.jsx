import React, { useEffect, useState } from "react";

const API_KEY = "10297976d924baac3e2111ecace9a82d";

export function Animados() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchAnimados = async () => {
      try {
        const allMovies = [];

        for (let page = 1; page <= 3; page++) {
          const res = await fetch(
            `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=es-ES&with_genres=16&page=${page}`
          );
          const data = await res.json();
          allMovies.push(...(data.results || []));
        }

        setMovies(allMovies);
      } catch (err) {
        console.error("Error cargando películas animadas:", err);
      }
    };

    fetchAnimados();
  }, []);

  return (
    <div className="animados-container">
      <h2>ANIMADAS</h2>
      <div className="animados-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="animados-card">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />
            <h3>{movie.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
