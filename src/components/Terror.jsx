import React, { useEffect, useState } from "react";

const API_KEY = "10297976d924baac3e2111ecace9a82d";

export function Terror() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHorror = async () => {
      try {
        const pagesToFetch = 3;
        const requests = [];

        for (let i = 1; i <= pagesToFetch; i++) {
          requests.push(
            fetch(
              `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=es-ES&with_genres=27&page=${i}`
            ).then((r) => r.json())
          );
        }

        const results = await Promise.all(requests);
        const allMovies = results.flatMap((r) => r.results || []);
        setMovies(allMovies);
      } catch (err) {
        console.error("Error al cargar películas de terror:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHorror();
  }, []);

  if (loading)
    return <p className="loading">Cargando películas de terror...</p>;

  return (
    <div className="terror-container">
      <h2>TERROR</h2>
      <div className="terror-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="terror-card">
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
