import { useEffect, useState, useRef } from "react";
import Samurai from "../../components/Samurai/Samurai";
import "./Chapter1.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHtml5, faCss3, faJs, faReact } from '@fortawesome/free-brands-svg-icons';
import { faShieldAlt } from "@fortawesome/free-solid-svg-icons";

function ChapterOne({ onFinish, onShieldUnlocked }) {
    const [skills, setSkills] = useState([]);
    const [samuraiState, setSamuraiState] = useState("stand");
    const [blackout, setBlackout] = useState(false);
    const [finalSkills, setFinalSkills] = useState(false);
    const [blast, setBlast] = useState(false);
    const [showCenterShield, setShowCenterShield] = useState(false);
    const hasUnlockedRef = useRef(false);

    useEffect(() => {
        setTimeout(() => {
            setSkills([
                { name: "HTML", class: "html", icon: faHtml5 },
                { name: "CSS", class: "css", icon: faCss3 },
                { name: "JavaScript", class: "javascript", icon: faJs },
                { name: "React", class: "react", icon: faReact },
            ]);

            const totalDuration = 8000 + (1.5 * 1000 * 3);

            setTimeout(() => {
                let flickerActive = true;

                const flicker = () => {
                    if (!flickerActive) return;
                    setBlackout(true);
                    setTimeout(() => setBlackout(false), 300);

                    const nextDelay = Math.floor(Math.random() * 700) + 300;
                    setTimeout(flicker, nextDelay);
                };

                flicker();

                setTimeout(() => {
                    setSamuraiState("power");

                    setTimeout(() => {
                        flickerActive = false;
                        setBlackout(false);
                        setFinalSkills(true);
                        setTimeout(() => {
                            setBlast(true);
                            
                            setTimeout(() => {
                                setFinalSkills(false);
                                setShowCenterShield(true);
                                
                                setTimeout(() => {
                                    if (onShieldUnlocked && !hasUnlockedRef.current) {
                                        hasUnlockedRef.current = true;
                                        onShieldUnlocked();
                                    }
                                }, 2500);

                                setTimeout(() => {
                                    if (onFinish) onFinish();
                                }, 4000);
                            }, 1500);

                        }, 4000);
                    }, 2000);
                }, 2000);
            }, totalDuration);
        }, 1000);
    }, [onFinish, onShieldUnlocked]);

    return (
        <div className="chapter-container" style={{ position: "relative", width: "100vw", height: "100vh", overflow: "hidden" }}>
            {blackout && <div className="blackout center"></div>}
            {finalSkills && (
                <div className="final-skills">
                    {skills.map((skill) => (
                        <div key={skill.name} className={`skill-final skill-${skill.class} ${blast ? "blast" : ""}`}>
                            <FontAwesomeIcon icon={skill.icon} size="2x" />
                        </div>
                    ))}
                </div>
            )}

            {blast && <div className="chapter-blast"></div>}

            <Samurai state={samuraiState} />

            {skills.map((skill, i) => (
                <div
                    key={skill.name}
                    className={`skill skill-${skill.class}`}
                    style={{ animationDelay: `${i * 1.5}s` }}
                >
                    <FontAwesomeIcon icon={skill.icon} size="lg" />
                </div>
            ))}

            {showCenterShield && (
                <div className="center-shield-unmount-wrapper">
                    <FontAwesomeIcon icon={faShieldAlt} className="unlocked-3d-shield-power" />
                </div>
            )}

            <style>{`
                .center-shield-unmount-wrapper {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    z-index: 3000;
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
                    95% { transform: translate(calc(-50vw + 20px), calc(-50vh + 20px)) scale(0.18) rotate(360deg); opacity: 1; }
                    100% { transform: translate(calc(-50vw + 20px), calc(-50vh + 20px)) scale(0.18) rotate(360deg); opacity: 0; }
                }
            `}</style>
        </div>
    );
}

export default ChapterOne;
