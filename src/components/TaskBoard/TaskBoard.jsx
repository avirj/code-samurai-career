import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import "./TaskBoard.css";

function TaskBoard({ tasks, titleText = 'CHAPTER MISSION COMPLETED'}) {
  return (
    <div className="task-board">
      <div className="board-glowing-backdrop"></div>

      <h2 className="board-heading" >{titleText}</h2>

      <div className="task-grid">
        {tasks.map((task, i) => (
          <div
            key={i}
            className="task-box"
            style={{ "--boxDelay": `${i * 0.15}s` }} // Staggers the appearance of each card smoothly
          >
            <div className="task-header">
              <FontAwesomeIcon icon={faCheckCircle} className="tick" />
              <div className="task-title">{task.title}</div>
            </div>
            <div className="task-solution-container">
              <span className="solution-prefix">SOLUTION:</span>
              <div className="task-solution">{task.solution}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskBoard;
