import React from "react";
import "./SkillsBoard.css";

function SkillsBoard({ categories = {}, titleText = 'SAMURAI SKILL TREE' }) {
  const categoryKeys = Object.keys(categories);

  return (
    <div className="skills-tree-board">
      <div className="skills-board-glowing-backdrop"></div>

      <h2 className="skills-board-heading">{titleText}</h2>

      <div className="skills-category-stream-grid">
        {categoryKeys.map((category, catIdx) => (
          <div 
            key={category} 
            className="skills-category-group-card"
            style={{ "--groupDelay": `${catIdx * 0.15}s` }}
          >
            <div className="category-header-row">
              <span className="category-node-pointer">◆</span>
              <h3 className="category-type-title">{category}</h3>
            </div>
            
            <div className="category-sub-skills-flex-wrap">
              {categories[category].map((skill, skillIdx) => (
                <div 
                  key={skillIdx} 
                  className="sub-skill-node-tag"
                  style={{ "--tagDelay": `${skillIdx * 0.04}s` }}
                >
                  <div className="skill-tag-emerald-glow"></div>
                  <span className="skill-tag-text-render">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkillsBoard;