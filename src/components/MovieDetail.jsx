import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_KEY = "10297976d924baac3e2111ecace9a82d";

export function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=es-ES`
        );
        const data = await res.json();
        setMovie(data);
      } catch (error) {
        console.error("Error al cargar la película:", error);
      }
    };
    fetchMovie();
  }, [id]);

  if (!movie) return <p style={{ color: "white" }}>Cargando...</p>;

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=Sin+Imagen";

  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "https://via.placeholder.com/1280x720?text=Sin+Fondo";

  return (
    <div
      style={{ color: "white", minHeight: "100vh", backgroundColor: "#000" }}
    >
      {/* Estilos globales responsive */}
      <style>
        {`
          @media (max-width: 800px) {
            .detail-container {
              flex-direction: column !important;
              padding: 20px !important;
              text-align: center;
            }
            .poster-img {
              width: 200px !important;
              margin: 0 auto !important;
            }
            .backdrop-header {
              height: 50vh !important;
              margin-top: 60px !important;
            }
            .backdrop-title-box {
              padding: 20px !important;
            }
          }
        `}
      </style>

      {/* Fondo */}
      <div
        className="backdrop-header"
        style={{
          backgroundImage: `url(${backdrop})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "70vh",
          position: "relative",
          marginTop: "80px",
        }}
      >
        <div
          className="backdrop-title-box"
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            background: "linear-gradient(transparent, rgba(0,0,0,0.95))",
            padding: "40px",
          }}
        >
          <h1 style={{ fontSize: "2.5rem", fontWeight: "bold" }}>
            {movie.title}
          </h1>
          <p style={{ color: "#ccc" }}>{movie.tagline}</p>
        </div>
      </div>

      {/* Contenido principal */}
      <div
        className="detail-container"
        style={{
          display: "flex",
          gap: "30px",
          padding: "40px",
        }}
      >
        <img
          src={poster}
          alt={movie.title}
          className="poster-img"
          style={{
            width: "300px",
            borderRadius: "12px",
            boxShadow: "0 0 25px rgba(255,0,0,0.4)",
          }}
        />

        <div>
          <h2>Sinopsis</h2>
          <p style={{ color: "#ccc" }}>{movie.overview}</p>

          <p>
            <strong>Fecha:</strong> {movie.release_date}
          </p>

          <p>
            <strong>Puntuación:</strong> ⭐ {movie.vote_average}
          </p>

          <Link
            to="/"
            style={{
              display: "inline-block",
              marginTop: "20px",
              padding: "10px 20px",
              backgroundColor: "#ff0000",
              color: "#fff",
              borderRadius: "8px",
              textDecoration: "none",
            }}
          >
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
