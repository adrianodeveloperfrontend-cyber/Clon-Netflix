import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const API_KEY = "10297976d924baac3e2111ecace9a82d";

export function SearchMovies() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [hoveredMovie, setHoveredMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);

  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
      return;
    }

    const fetchSearch = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=es-ES&query=${encodeURIComponent(
            query
          )}`
        );
        const data = await res.json();
        setResults(data.results || []);
      } catch (err) {
        console.error("❌ Error buscando películas:", err);
      }
    };

    const delay = setTimeout(fetchSearch, 500);
    return () => clearTimeout(delay);
  }, [query]);

  const fetchTrailer = async (movieId) => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}&language=es-ES`
      );
      const data = await res.json();
      const trailer = data.results.find(
        (vid) => vid.type === "Trailer" && vid.site === "YouTube"
      );
      setTrailerKey(trailer ? trailer.key : null);
    } catch (err) {
      console.error("❌ Error cargando tráiler:", err);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "transparent",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
        position: "relative",
        zIndex: 2,
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
          marginBottom: "30px",
        }}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
          alt="Netflix"
          style={{ height: "60px" }}
        />
        <input
          type="search"
          placeholder="¿Qué quieres ver hoy?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            width: "300px",
            border: "none",
            outline: "none",
          }}
        />
      </header>

      {results.length > 0 ? (
        <div className="container">
          <h2 className="mb-3 text-light">Resultados para “{query}”</h2>
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            {results.map((movie) => (
              <div
                key={movie.id}
                className="text-center position-relative"
                style={{
                  width: "220px",
                  transition: "transform 0.3s",
                  borderRadius: "8px",
                  overflow: "hidden",
                  cursor: "pointer",
                }}
                onMouseEnter={() => {
                  setHoveredMovie(movie.id);
                  fetchTrailer(movie.id);
                }}
                onMouseLeave={() => {
                  setHoveredMovie(null);
                  setTrailerKey(null);
                }}
              >
                {hoveredMovie === movie.id && trailerKey ? (
                  <iframe
                    width="100%"
                    height="330"
                    src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1`}
                    title="Trailer"
                    frameBorder="0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <img
                    src={
                      movie.poster_path
                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                        : "https://via.placeholder.com/200x300?text=Sin+Imagen"
                    }
                    alt={movie.title}
                    className="rounded w-100"
                    style={{
                      transform:
                        hoveredMovie === movie.id ? "scale(1.05)" : "scale(1)",
                      transition: "transform 0.3s ease",
                    }}
                  />
                )}
                <p
                  style={{
                    fontSize: "0.9rem",
                    marginTop: "8px",
                    color: "#ccc",
                  }}
                >
                  {movie.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <h5 style={{ textAlign: "center", color: "#aaa" }}>
          Empieza a escribir para buscar películas...
        </h5>
      )}
    </div>
  );
}
