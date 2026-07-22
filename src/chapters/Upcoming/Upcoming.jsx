import { useState, useEffect } from "react";
import Samurai from "../../components/Samurai/Samurai";
import Badge from "../../components/Badge/Badge";
import TaskBoard from "../../components/TaskBoard/TaskBoard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faListAlt, faTimes } from "@fortawesome/free-solid-svg-icons";
import careerData from "../../assets/data/careerData.json";
import AchievementsBoard from "../../components/AchievementsBoard/AchievementsBoard"
import SkillsBoard from "../../components/SkillsBoard/SkillsBoard";
import "./Upcoming.css";

function Upcoming({ onFinish, shieldCount }) {
    const [phase] = useState("standWithSword");
    const [textStage, setTextStage] = useState("hidden");
    const [showMissionsModal, setShowMissionsModal] = useState(false);
    const [showSkillsModal, setShowSkillsModal] = useState(false);
    const [showAchievementsModal, setShowAchievementsModal] = useState(false);

    const allHistoricalTasks = [
        ...careerData.WildJasmine.tasks,
        ...careerData.Innoventes.tasks,
        ...careerData.HCL.tasks
    ];

    const allHistoricalAchievements = [
        ...careerData.WildJasmine.achievementsUnlocked,
        ...careerData.Innoventes.achievementsUnlocked,
        ...careerData.HCL.achievementsUnlocked
    ];

    const organizedSkillsMap = careerData.skillTree;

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
                    <h2 className="status-title">CAMPAIGN PROGRESS</h2>
                    <div style={{ width: "100%", maxWidth: "280px", margin: "0 auto 20px auto", display: "flex", alignItems: "center", gap: "12px" }}>
                        <div style={{ flexGrow: 1, height: "6px", background: "#1a1a1a", borderRadius: "3px", overflow: "hidden", border: "1px solid rgba(0, 255, 255, 0.2)", boxShadow: "0 0 10px rgba(0, 255, 255, 0.1)" }}>
                            <div style={{ width: "100%", height: "100%", background: "linear-gradient(90deg, #ff5f00, #00ffff)", boxShadow: "0 0 8px #00ffff, 0 0 15px #ff5f00" }}></div>
                        </div>
                        <span style={{ color: "#00ffff", fontFamily: "'Courier New', Courier, monospace", fontSize: "14px", fontWeight: "900", textShadow: "0 0 8px rgba(0, 255, 255, 0.6)" }}>100%</span>
                    </div>
                    <div className="status-grid">
                        <p className="status-stat">⚔️ Master Samurai</p>
                        <p className="status-level">Level <span style={{ color: "#00ffff", fontWeight: "900", textShadow: "0 0 8px rgba(0, 255, 255, 0.6)" }}>8+</span></p>
                        <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                            Completed Missions: <span style={{ color: "#ffaa00", fontWeight: "900", textShadow: "0 0 8px rgba(255, 95, 0, 0.6)" }}>24</span>
                            <button className="stats-view-toggle-btn text-amber" onClick={() => setShowMissionsModal(true)}>
                                <FontAwesomeIcon icon={faListAlt} />
                            </button>
                        </p>
                        <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                            Achievements Unlocked: <span style={{ color: "#00ffff", fontWeight: "900", textShadow: "0 0 8px rgba(0, 255, 255, 0.6)" }}>32+</span>
                            <button className="stats-view-toggle-btn text-blue" onClick={() => setShowAchievementsModal(true)}>
                                <FontAwesomeIcon icon={faListAlt} />
                            </button>
                        </p>
                        <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                            Skills Unlocked: <span style={{ color: "#00ff77", fontWeight: "900", textShadow: "0 0 8px rgba(0, 255, 119, 0.6)" }}>45+</span>
                            <button className="stats-view-toggle-btn text-green" onClick={() => setShowSkillsModal(true)}>
                                <FontAwesomeIcon icon={faListAlt} />
                            </button>
                        </p>
                        <p>Bosses Defeated: Enterprise Challenges</p>
                    </div>

                    <div className="divider-line">━━━━━━━━━━━━━━━━━━</div>

                    <h2 className="status-title">NEXT QUEST</h2>
                    <p className="quest-desc">Seeking a team that values craftsmanship, ownership, and continuous learning.</p>
                    <p className="quest-highlight">Ready to unlock the next skill... with your company.</p>
                    <button
                        className="recruit-samurai-btn"
                        onClick={() => window.open("/AbhishekRaj_Resume.pdf", "_blank", "noopener,noreferrer")}
                    >
                        WOULD YOU LIKE TO RECRUIT THIS SAMURAI?
                    </button>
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

            {showAchievementsModal && (
                <div className="fixed-modal-wrapper-layer">
                    <button className="close-modal-trigger-btn blue-theme" onClick={() => setShowAchievementsModal(false)}>
                        <FontAwesomeIcon icon={faTimes} />
                    </button>
                    <div>
                        <AchievementsBoard achievements={allHistoricalAchievements} titleText='ACHIEVEMENTS UNLOCKED' />
                    </div>
                </div>
            )}

            {showSkillsModal && (
                <div className="fixed-modal-wrapper-layer">
                    <button className="close-modal-trigger-btn green-theme" onClick={() => setShowSkillsModal(false)}>
                        <FontAwesomeIcon icon={faTimes} />
                    </button>
                    <SkillsBoard categories={organizedSkillsMap} titleText="SKILLS UNLOCKED" />
                </div>
            )}
        </div>
    );
}

export default Upcoming;
