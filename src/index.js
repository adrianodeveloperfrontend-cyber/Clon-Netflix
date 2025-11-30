import React from "react";
import ReactDOM from "react-dom/client";
import "./header.css";
import "./Terror.css";
import "./Comedia.css";
import "./Familiares.css";
import "./Animados.css";
import "./MovieCarousel.css";
import "./Opiniones.css";
import "./Chatbot.css";
import "./responsive.css";
import "./MovieDetail.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Squares from "./reactbits/Squares";
import { Intro } from "./components/Intro";
import { MovieCarousel } from "./components/MovieCarousel";
import { Header } from "./components/Header";
import { Terror } from "./components/Terror";
import { Comedia } from "./components/Comedia";
import { Familiares } from "./components/Familiares";
import { Animados } from "./components/Animados";
import { Opiniones } from "./components/Opiniones";
import { Chatbot } from "./components/Chatbot";
import { MovieDetail } from "./components/MovieDetail";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <Router>
    <>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 0,
        }}
      >
        <Squares
          speed={0.3}
          squareSize={40}
          direction="right"
          borderColor="#ff0000"
          hoverFillColor="#000"
        />
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>
        <Header />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <MovieCarousel />
                <Intro />
                <Opiniones />
              </>
            }
          />
          <Route path="/terror" element={<Terror />} />
          <Route path="/comedia" element={<Comedia />} />
          <Route path="/familiares" element={<Familiares />} />
          <Route path="/animados" element={<Animados />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
        </Routes>
      </div>
      <Chatbot />
    </>
  </Router>
);
