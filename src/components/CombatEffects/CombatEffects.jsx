import React from "react";
import "./CombatEffects.css";

function CombatEffects({ isActive }) {
  if (!isActive) return null;

  return (
    <div className="combat-effects-master-viewport run-screen-shake">
      <div className="ambient-volcanic-vignette"></div>
      <div className="plasma-lightning-sheet"></div>
      <div className="lightning-bolt-fork bolt-left"></div>
      <div className="lightning-bolt-fork bolt-right"></div>
    </div>
  );
}

export default CombatEffects;