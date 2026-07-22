import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBolt, faAtom, faCodeBranch } from '@fortawesome/free-solid-svg-icons';
import "./AchievementUnlocked.css";

const powerIcons = [faBolt, faAtom, faCodeBranch];

function AchievementUnlocked({ achievements = [], onAllComplete }) {
  const [visibleIndex, setVisibleIndex] = useState(0);

  useEffect(() => {
    if (achievements.length === 0) return;

    if (visibleIndex >= achievements.length) {
      if (onAllComplete) onAllComplete();
      return;
    }

    const timer = setTimeout(() => {
      setVisibleIndex((prev) => prev + 1);
    }, 3200);

    return () => clearTimeout(timer);
  }, [visibleIndex, achievements, onAllComplete]);

  if (visibleIndex < 0 || visibleIndex >= achievements.length) return null;

  return (
    <div className="achievement-overlay-node">
      <div className="power-unlock-card" key={visibleIndex}>
        <div className="cyber-grid-scan"></div>
        
        <div className="power-icon-frame">
          <FontAwesomeIcon 
            icon={powerIcons[visibleIndex % powerIcons.length]} 
            className="power-lightning-bolt" 
          />
        </div>
        
        <div className="power-text-layout">
          <span className="power-alert-badge">ACHIEVEMENT UNLOCKED</span>
          <h3 className="power-title-string">{achievements[visibleIndex]}</h3>
        </div>
      </div>
    </div>
  );
}

export default AchievementUnlocked;
