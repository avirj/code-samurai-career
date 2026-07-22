import { useEffect, useState, useRef } from "react";
import Samurai from "../Samurai/Samurai";
import TaskCard from "../TaskCard/TaskCard";
import TaskBoard from "../TaskBoard/TaskBoard";
import AchievementUnlocked from "../AchievementUnlocked/AchievementUnlocked";
import ChapterIntro from "../ChapterInto/ChapterIntro";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldAlt } from "@fortawesome/free-solid-svg-icons";
import {
    faCog,
    faTasks,
    faRocket,
    faBug,
    faCode
} from '@fortawesome/free-solid-svg-icons';
import { faCodepen } from '@fortawesome/free-brands-svg-icons';
import CombatEffects from "../CombatEffects/CombatEffects";

const iconMap = {
    task: faTasks,
    bug: faBug,
    optimization: faRocket,
    refactor: faCode,
    feature: faCog,
    codepen: faCodepen
};

function Mission({ onFinish, onShieldUnlocked, missionTitle, tasks = [], chapterPowers = [] }) {
    const [activeIndex, setActiveIndex] = useState(-1);
    const [allowBlast, setAllowBlast] = useState(false);
    const [showBoard, setShowBoard] = useState(false);
    const [showAchievements, setShowAchievements] = useState(false);
    const [showCenterShield, setShowCenterShield] = useState(false);
    const [explodedCount, setExplodedCount] = useState(0);
    const [samuraiState, setSamuraiState] = useState("standWithSword");
    const [showIntro, setShowIntro] = useState(true);
    const hasUnlockedRef = useRef(false);

    const handleIntroComplete = () => {
        setShowIntro(false);
        setActiveIndex(0);
    };

    const handleNextShowcaseTrigger = () => {
        if (activeIndex === -1) return;
        setActiveIndex((prev) => {
            const nextIndex = prev + 1;
            if (nextIndex >= tasks.length) {
                setSamuraiState("fighting");
                setTimeout(() => {
                    setAllowBlast(true);
                }, 3000);
            }
            return nextIndex;
        });
    };

    const handleCardExploded = () => {
        setExplodedCount((prevCount) => {
            const currentTotal = prevCount + 1;
            if (currentTotal === tasks.length) {
                setTimeout(() => {
                    setSamuraiState("standWithSword");
                    setShowBoard(true);
                    setTimeout(() => {
                        setShowAchievements(true);
                    }, 4000);
                }, 500);
            }
            return currentTotal;
        });
    };

    const handleLaunchShieldSequence = () => {
        setShowAchievements(false);
        setShowCenterShield(true);

        setTimeout(() => {
            if (onShieldUnlocked && !hasUnlockedRef.current) {
                hasUnlockedRef.current = true;
                onShieldUnlocked();
            }
        }, 2200);

        setTimeout(() => {
            if (onFinish) onFinish();
        }, 4000);
    };

    return (
        <div className="chapter-container" style={{ position: "relative", width: "100vw", height: "100vh", overflow: "hidden" }}>

            {showIntro && (
                <ChapterIntro
                    text={missionTitle}
                    onComplete={handleIntroComplete}
                />
            )}

            <CombatEffects isActive={samuraiState === "fighting"} />

            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 50 }}>
                <Samurai state={samuraiState} />
            </div>

            {activeIndex >= 0 && tasks.map((task, i) => (
                <TaskCard
                    key={i}
                    task={task}
                    icon={iconMap[task.type]}
                    index={i}
                    activeIndex={activeIndex}
                    allowBlast={allowBlast}
                    onShowcaseComplete={handleNextShowcaseTrigger}
                    onExplodeComplete={handleCardExploded}
                />
            ))}

            {showBoard && <TaskBoard tasks={tasks} />}

            {showAchievements && (
                <AchievementUnlocked
                    achievements={chapterPowers}
                    onAllComplete={handleLaunchShieldSequence}
                />
            )}

            {showCenterShield && (
                <div className="center-shield-unmount-wrapper">
                    <FontAwesomeIcon icon={faShieldAlt} className="unlocked-3d-shield-power" />
                </div>
            )}

            <style>{`
                .center-shield-unmount-wrapper {
                    position: fixed;
                    top: 0px;
                    left: 0px;
                    width: 100vw;
                    height: 100vh;
                    z-index: 3000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    pointer-events: none;
                    perspective: 1000px;
                }
                .unlocked-3d-shield-power {
                    font-size: 80px;
                    color: goldenrod;
                    filter: drop-shadow(0 0 20px #ffaa00);
                    animation: shieldEpicRevealAndFly 2.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
                }
                @keyframes shieldEpicRevealAndFly {
                    0% { transform: scale(0) rotateY(-180deg); opacity: 0; }
                    35% { transform: scale(1.4) rotateY(15deg); opacity: 1; filter: drop-shadow(0 0 40px #ff4500) brightness(1.3); }
                    60% { transform: scale(1.4) rotateY(-15deg); opacity: 1; }
                    100% { transform: translate(calc(-50vw + 24px), calc(-50vh + 24px)) scale(0.18) rotate(360deg); opacity: 0; }
                }
            `}</style>
        </div>
    );
}

export default Mission;
