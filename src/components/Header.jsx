import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../header.css";

const API_KEY = "10297976d924baac3e2111ecace9a82d";

export function Header() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
      return;
    }

    const fetchMovies = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=es-ES&query=${query}`
        );
        const data = await res.json();
        setResults(data.results || []);
      } catch (err) {
        console.error("Error buscando películas:", err);
      }
    };

    fetchMovies();
  }, [query]);

  return (
    <header className="header">
      <Link to="/">
        <img
          className="net"
          src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
          alt="Netflix"
        />
      </Link>

      <div className="sections-movie">
        <Link to="/Terror">Terror</Link>
        <Link to="/comedia">Comedia</Link>
        <Link to="/familiares">Familiares</Link>
        <Link to="/animados">Animados</Link>
      </div>

      <div className="search">
        <i className="bi bi-search"></i>
        <div className="content">
          <input
            id="search-input"
            type="search"
            placeholder="Buscar..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {results.length > 0 && (
        <div className="search-results">
          <h3 className="search-title">Resultados:</h3>

          <div className="results-grid">
            {results.map((movie) => (
              <div key={movie.id} className="result-item">
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="result-img"
                />
                <p className="result-name">{movie.title}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
