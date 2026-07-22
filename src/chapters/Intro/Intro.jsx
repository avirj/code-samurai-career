import { useState, useEffect } from "react";
import Samurai from "../../components/Samurai/Samurai";
import "./Intro.css";

function Intro({ onFinish }) {
  const [phase, setPhase] = useState("idle");

  const handleClick = () => {
    if (phase !== "idle") return;
    setPhase("walking");
    setTimeout(() => {
      setPhase("stand");
      setTimeout(() => {
        setPhase("title");
        // fade out title after showing it
        setTimeout(() => {
          setPhase("title-fade");
          setTimeout(() => onFinish(), 2000); // move to Chapter One
        }, 2000);
      }, 1000);
    }, 2000);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Enter") handleClick();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [phase]);

  return (
    <div className="intro-container" onClick={handleClick}>
      <div
        className={`fog ${phase === "walking"
          ? "fog-clear"
          : phase === "title" || phase === "stand" || phase === "title-fade"
            ? "opacity-0-ease"
            : ""
          }`}
      ></div>

      {phase === "idle" && (
        <>
          <p className="desktopText"
            style={{ position: "relative", zIndex: 99 }}
          >
            Click or press Enter to unfold the story
          </p>
          <p className="mobileText"
            style={{ position: "relative", zIndex: 99 }}
          >
            Tap on Screen to unfold the story
          </p>
        </>
      )}

      <Samurai state={phase} />

      {phase === "title" && (
        <h1 className="intro-title">Code Samurai: A Frontend Odyssey</h1>
      )}

      {phase === "title-fade" && (
        <h1 className="intro-title fade-out">Code Samurai: A Frontend Odyssey</h1>
      )}
    </div>
  );
}

export default Intro;
