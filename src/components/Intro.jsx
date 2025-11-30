import React, { useState } from "react";
import introVideo from "../videos/intro.mp4";

export function Intro() {
  const [fadeOut, setFadeOut] = useState(false);

  const handleVideoEnd = () => {
    setFadeOut(true);
  };

  return (
    <div
      className={`introduccion position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-black ${
        fadeOut ? "fade-out" : ""
      }`}
      style={{ zIndex: 9999 }}
    >
      <video
        src={introVideo}
        autoPlay
        controls
        playsInline
        onEnded={handleVideoEnd}
        className="w-100 h-100"
        style={{ objectFit: "cover" }}
      ></video>

      <style>{`
        .introduccion {
          animation: fadeIn 1s ease-in-out;
        }

        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }

        .fade-out {
          animation: fadeOut 1.2s ease-in-out forwards;
        }

        @keyframes fadeOut {
          0% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.1); visibility: hidden; }
        }
      `}</style>
    </div>
  );
}
