import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const API_KEY = "10297976d924baac3e2111ecace9a82d";

export function MovieCarousel() {
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [upcoming, setUpcoming] = useState([]);

  const popularRef = useRef(null);
  const topRatedRef = useRef(null);
  const nowPlayingRef = useRef(null);
  const upcomingRef = useRef(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const urls = [
          `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=es-ES&page=1`,
          `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=es-ES&page=1`,
          `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=es-ES&page=1`,
          `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=es-ES&page=1`,
        ];

        const [popRes, topRes, nowRes, upRes] = await Promise.all(
          urls.map((url) => fetch(url).then((r) => r.json()))
        );

        setPopular(popRes.results || []);
        setTopRated(topRes.results || []);
        setNowPlaying(nowRes.results || []);
        setUpcoming(upRes.results || []);
      } catch (err) {
        console.error("Error cargando películas:", err);
      }
    };

    fetchData();
  }, []);

  const scroll = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = 400;
      ref.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const renderCarousel = (title, movies, ref) => (
    <div className="container my-5 position-relative">
      <h2 className="mb-3 text-light fw-bold">{title}</h2>

      <button className="scroll-btn left" onClick={() => scroll(ref, "left")}>
        ❮
      </button>

      <div ref={ref} className="d-flex overflow-auto gap-3 p-2 movie-scroll">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="movie-card text-center"
            style={{ width: "180px", flex: "0 0 auto", cursor: "pointer" }}
            onClick={() => navigate(`/movie/${movie.id}`)} // 👈 redirige al detalle
          >
            <div className="movie-image-container">
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : "https://via.placeholder.com/180x270?text=Sin+imagen"
                }
                alt={movie.title}
                className="rounded w-100 shadow movie-image"
              />
              <div className="overlay">
                <button className="view-button">Ver película</button>
              </div>
            </div>
            <p className="text-light mt-2" style={{ fontSize: "0.9rem" }}>
              {movie.title}
            </p>
          </div>
        ))}
      </div>

      <button className="scroll-btn right" onClick={() => scroll(ref, "right")}>
        ❯
      </button>
    </div>
  );

  return (
    <div
      style={{
        background: "transparent",
        minHeight: "100vh",
        paddingTop: "120px",
        position: "relative",
        zIndex: 2,
      }}
    >
      {renderCarousel("🎬 Populares", popular, popularRef)}
      {renderCarousel("⭐ Mejor Valoradas", topRated, topRatedRef)}
      {renderCarousel("🔥 En Cartelera", nowPlaying, nowPlayingRef)}
      {renderCarousel("🎥 Próximos Estrenos", upcoming, upcomingRef)}
    </div>
  );
}
