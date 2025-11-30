import React, { useEffect, useState } from "react";

const API_KEY = "10297976d924baac3e2111ecace9a82d";

export function Comedia() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchComedias = async () => {
      try {
        const allMovies = [];

        for (let page = 1; page <= 3; page++) {
          const res = await fetch(
            `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=es-ES&with_genres=35&page=${page}`
          );
          const data = await res.json();
          allMovies.push(...(data.results || []));
        }

        setMovies(allMovies);
      } catch (err) {
        console.error("Error cargando comedias:", err);
      }
    };

    fetchComedias();
  }, []);

  return (
    <div className="comedia-container">
      <h2> COMEDIA</h2>
      <div className="comedia-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="comedia-card">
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
