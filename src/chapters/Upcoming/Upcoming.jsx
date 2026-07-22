import { useState, useEffect } from "react";
import Samurai from "../../components/Samurai/Samurai";
import Badge from "../../components/Badge/Badge";
import TaskBoard from "../../components/TaskBoard/TaskBoard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faListAlt, faTimes } from "@fortawesome/free-solid-svg-icons";
import careerData from "../../assets/data/chapter.json";
import SkillsBoard from "../../components/SkillsBoard/SkillsBoard"
import "./Upcoming.css";

function Upcoming({ onFinish, shieldCount }) {
    const [phase] = useState("standWithSword");
    const [textStage, setTextStage] = useState("hidden");
    const [showMissionsModal, setShowMissionsModal] = useState(false);
    const [showSkillsModal, setShowSkillsModal] = useState(false);

    const allHistoricalTasks = [
        ...careerData.WildJasmine.tasks,
        ...careerData.Innoventes.tasks,
        ...careerData.HCL.tasks
    ];

    const allHistoricalSkills = [
        ...careerData.WildJasmine.skillsUnlocked,
        ...careerData.Innoventes.skillsUnlocked,
        ...careerData.HCL.skillsUnlocked
    ];

    useEffect(() => {
        setTextStage("stage1");
        const stage2Timer = setTimeout(() => {
            setTextStage("stage2");
        }, 8500);
        return () => clearTimeout(stage2Timer);
    }, []);

    return (
        <div className="upcoming-container">
            <Badge count={shieldCount} />

            <div className="upcoming-samurai-wrapper">
                <Samurai state={phase} />
            </div>

            {textStage === "stage1" && (
                <div className="text-section-1">
                    <p>Every chapter taught me something.</p>
                    <p>Every challenge made me stronger.</p>
                    <p>Every project sharpened my craft.</p>
                    <p className="highlight-text">Now...</p>
                    <p>I'm looking for the next chapter.</p>
                    <p className="highlight-text">Perhaps it's yours.</p>
                </div>
            )}

            {textStage === "stage2" && (
                <div className="text-section-2">
                    <h2 className="status-title">CURRENT STATUS</h2>
                    <div className="status-grid">
                        <p className="status-stat">⚔️ Master Samurai</p>
                        <p className="status-level">Level <span style={{ color: "#00ffff", fontWeight: "900", textShadow: "0 0 8px rgba(0, 255, 255, 0.6)" }}>8+</span></p>
                        <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                            Completed Missions: <span style={{ color: "#ff5f00", fontWeight: "900", textShadow: "0 0 8px rgba(255, 95, 0, 0.6)" }}>24</span>
                            <button className="stats-view-toggle-btn text-orange" onClick={() => setShowMissionsModal(true)}>
                                <FontAwesomeIcon icon={faListAlt} />
                            </button>
                        </p>
                        <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                            Skills Unlocked: <span style={{ color: "#ffcc00", fontWeight: "900", textShadow: "0 0 8px rgba(255, 204, 0, 0.6)" }}>32+</span>
                            <button className="stats-view-toggle-btn text-gold" onClick={() => setShowSkillsModal(true)}>
                                <FontAwesomeIcon icon={faListAlt} />
                            </button>
                        </p>
                        <p>Bosses Defeated: Enterprise Challenges</p>
                    </div>

                    <div className="divider-line">━━━━━━━━━━━━━━━━━━</div>

                    <h2 className="status-title">NEXT QUEST</h2>
                    <p className="quest-desc">Seeking a team that values craftsmanship, ownership, and continuous learning.</p>
                    <p className="quest-highlight">Ready to unlock the next skill... with your company.</p>

                </div>
            )}

            {showMissionsModal && (
                <div className="fixed-modal-wrapper-layer">
                    <button className="close-modal-trigger-btn" onClick={() => setShowMissionsModal(false)}>
                        <FontAwesomeIcon icon={faTimes} />
                    </button>
                    <div>
                        <TaskBoard tasks={allHistoricalTasks} titleText='MISSION COMPLETED' />
                    </div>
                </div>
            )}

            {showSkillsModal && (
                <div className="fixed-modal-wrapper-layer">
                    <button className="close-modal-trigger-btn blue-theme" onClick={() => setShowSkillsModal(false)}>
                        <FontAwesomeIcon icon={faTimes} />
                    </button>
                    <div>
                        <SkillsBoard skills={allHistoricalSkills} titleText='SKILLS UNLOCKED' />
                    </div>
                </div>
            )}
        </div>
    );
}

export default Upcoming;
