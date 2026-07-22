import React, { useEffect, useState } from "react";
import "./Timeline.css";

function Timeline({ currentYear }) {
    const startYear = 1996;
    const milestones = [1996,2018,2021,2022,2026];
    const maxYear = milestones[milestones.length - 1];
    const progressPercent =
        ((currentYear - startYear) / (maxYear - startYear)) * 100;

    const [animatedHeight, setAnimatedHeight] = useState(0);

    useEffect(() => {
        // Animate the bar fill when currentYear changes
        setTimeout(() => {
            setAnimatedHeight(100 - progressPercent);
        }, 300); // delay for smooth effect
    }, [progressPercent]);

    return (
        <div className="timeline-container">
            <div className="timeline-bar">
                <div
                    className="timeline-progress"
                    style={{ height: `${animatedHeight}%` }}
                >
                    <div className="liquid"></div>
                </div>
            </div>

            <div className="timeline-years">
                {milestones.map((year) => (
                    <div
                        key={year}
                        className={`timeline-year ${year <= currentYear ? "active" : ""}`}
                    >
                        {year}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Timeline;
