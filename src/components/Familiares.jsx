import React, { useEffect, useState } from "react";

const API_KEY = "10297976d924baac3e2111ecace9a82d";

export function Familiares() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchFamiliares = async () => {
      try {
        const allMovies = [];

        for (let page = 1; page <= 3; page++) {
          const res = await fetch(
            `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=es-ES&with_genres=10751&page=${page}`
          );
          const data = await res.json();
          allMovies.push(...(data.results || []));
        }

        setMovies(allMovies);
      } catch (err) {
        console.error("Error cargando películas familiares:", err);
      }
    };

    fetchFamiliares();
  }, []);

  return (
    <div className="familiares-container">
      <h2>PELÍCULAS FAMILIARES</h2>
      <div className="familiares-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="familiares-card">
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
