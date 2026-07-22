import React from "react";
import "./SkillsBoard.css";

function SkillsBoard({ skills, titleText = 'SKILLS UNLOCKED' }) {
  return (
    <div className="skill-board">
      <div className="skill-board-glowing-backdrop"></div>

      <h2 className="skill-board-heading">{titleText}</h2>

      <div className="skill-grid">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="skill-box"
            style={{ "--boxDelay": `${i * 0.05}s` }}
          >
            <div className="skill-badge-blue-glow"></div>
            <span className="skill-badge-text-render">{skill}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkillsBoard;
