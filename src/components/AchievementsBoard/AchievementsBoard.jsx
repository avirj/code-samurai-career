import React from "react";
import "./AchievementsBoard.css";

function AchievementsBoard({ achievements, titleText = 'ACHIEVEMENTS UNLOCKED' }) {
  return (
    <div className="achievement-board">
      <div className="achievement-board-glowing-backdrop"></div>

      <h2 className="achievement-board-heading">{titleText}</h2>

      <div className="achievement-grid">
        {achievements.map((achievement, i) => (
          <div
            key={i}
            className="achievement-box"
            style={{ "--boxDelay": `${i * 0.05}s` }}
          >
            <div className="spotlight-shadow-glow"></div>
            <div className="achievement-badge-blue-glow"></div>
            <span className="achievement-badge-text-render">{achievement}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AchievementsBoard;
