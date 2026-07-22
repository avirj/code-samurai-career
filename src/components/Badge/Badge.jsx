import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShieldAlt } from "@fortawesome/free-solid-svg-icons";

function Badge({ count = 0 }) {
    const badges = Array.from({ length: count });

    const styles = {
        color: "goldenrod",
        fontSize: "14px",
        margin: "4px",
        textShadow: "1px 1px 0px #3a2503, 2px 2px 1px #110a00, 0px 0px 4px #ffffff, 0px 0px 10px #ffaa00, 0px 0px 25px #ff4500, 0px 0px 40px rgba(255, 69, 0, 0.5)",
        filter: "drop-shadow(2px 4px 6px rgba(0, 0, 0, 0.8))",
        transition: "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
    };

    const divStyle = {
        position: "fixed",
        top: "0px",
        left: "0px",
        zIndex: "2000",
        padding: "16px 6px",
        display: "flex",
        gap: "2px"
    };

    return (
        <div style={divStyle}>
            {badges.map((_, i) => (
                <FontAwesomeIcon 
                    key={i} 
                    icon={faShieldAlt} 
                    style={{
                        ...styles,
                        animation: i === badges.length - 1 ? "hudPop 0.4s ease-out" : "none"
                    }} 
                />
            ))}
            
            <style>{`
                @keyframes hudPop {
                    0% { transform: scale(0.5); filter: brightness(2); }
                    70% { transform: scale(1.3); }
                    100% { transform: scale(1); }
                }
            `}</style>
        </div>
    );
}

export default Badge;
