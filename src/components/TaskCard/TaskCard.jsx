import React, { useEffect, useState, useRef } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import "./TaskCard.css";

function TaskCard({ task, icon, index, activeIndex, allowBlast, onShowcaseComplete, onExplodeComplete }) {
  const [phase, setPhase] = useState("idle");
  const cardRef = useRef(null);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  const [blastCoords, setBlastCoords] = useState({ x: "0px", y: "0px" });

  // Generate 3D Elliptical parameters
  const uniqueTrackRef = useRef({
    // Perfectly distributes start positions around the circular plane map layout
    startAngle: `${(index * (360 / 6)) + Math.random() * 15}deg`, 
    radiusX: `${220 + Math.random() * 90}px`, // Wide ellipse X plane path bounds
    radiusY: `${100 + Math.random() * 40}px`, // Squashed Y plane to create vertical tilt perspective depth look
    orbitSpeed: `${4.0 + Math.random() * 6}s` // Varying orbit speed rates
  });

  useEffect(() => {
    if (index === activeIndex && phase === "idle") {
      setPhase("rise");
    } else if (index < activeIndex && phase === "shrink") {
      setPhase("orbit");
    }
  }, [activeIndex, index, phase]);

  useEffect(() => {
    if (!allowBlast || phase !== "orbit" || !cardRef.current) return;

    const blastTimer = setTimeout(() => {
      const computedStyle = window.getComputedStyle(cardRef.current);
      const matrix = new DOMMatrix(computedStyle.transform);
      
      setBlastCoords({
        x: `${matrix.m41}px`,
        y: `${matrix.m42}px`
      });

      setPhase("blast");
    }, index * 450); 
    
    return () => clearTimeout(blastTimer);
  }, [allowBlast, phase, index]);

  // HTML5 Particle Canvas Explosion Engine
  useEffect(() => {
    if (phase !== "blast" || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = 400;
    canvas.height = 400;

    const particles = [];
    const particleCount = 70;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 7 + 3; 
      particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 4 + 1.2,
        color: i % 3 === 0 ? "#ff4500" : i % 3 === 1 ? "#ffaa00" : "#ffcc00",
        alpha: 1,
        decay: Math.random() * 0.02 + 0.012,
        gravity: 0.03
      });
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let activeParticles = 0;

      particles.forEach((p) => {
        if (p.alpha <= 0) return;
        activeParticles++;

        p.x += p.vx;
        p.y += p.vy + p.gravity;
        p.alpha -= p.decay;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 14;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      if (activeParticles > 0) {
        animationRef.current = requestAnimationFrame(animateParticles);
      } else {
        setPhase("dead");
        onExplodeComplete();
      }
    }

    animateParticles();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [phase, onExplodeComplete]);

  const handleAnimationEnd = (e) => {
    if (e.target !== e.currentTarget) return; 

    if (phase === "rise") {
      setPhase("showcase");
    } else if (phase === "showcase") {
      setPhase("shrink");
    } else if (phase === "shrink") {
      onShowcaseComplete(); 
    }
  };

  if (phase === "idle" || phase === "dead") return null;

  const style = {
    "--startAngle": uniqueTrackRef.current.startAngle,
    "--radiusX": uniqueTrackRef.current.radiusX,
    "--radiusY": uniqueTrackRef.current.radiusY,
    "--orbitSpeed": uniqueTrackRef.current.orbitSpeed,
    "--currentX": blastCoords.x,
    "--currentY": blastCoords.y
  };

  return (
    <div 
      ref={cardRef}
      className={`task-card-container ${phase}`} 
      style={style}
      onAnimationEnd={handleAnimationEnd}
    >
      <div className="fire-glow-accent"></div>
      
      <div className="card-inner-layout">
        <FontAwesomeIcon icon={icon} size="lg" className="task-burning-icon" />
        
        {phase === "showcase" && (
          <div className="task-animated-text">
            <span className="task-title-text">{task.title}</span>
          </div>
        )}
      </div>

      {phase === "blast" && (
        <>
          <div className="fiery-ring ring-primary"></div>
          <div className="fiery-ring ring-secondary"></div>
          <canvas ref={canvasRef} className="blast-particle-canvas" />
        </>
      )}
    </div>
  );
}

export default TaskCard;
