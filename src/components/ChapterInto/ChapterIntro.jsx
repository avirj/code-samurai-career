import React, { useEffect, useState } from "react";

function ChapterIntro({ text = "", onComplete }) {
    const [displayedText, setDisplayedText] = useState("");

    useEffect(() => {
        if (!text) return;
        let index = 0;
        const interval = setInterval(() => {
            index++;
            setDisplayedText(text.substring(0, index));
            if (index >= text.length) {
                clearInterval(interval);
                setTimeout(() => {
                    if (onComplete) onComplete();
                }, 3000);
            }
        }, 75);
        return () => clearInterval(interval);
    }, [text, onComplete]);

    return (
        <div className="typing-intro-overlay">
            <div className="typing-text-box">
                {displayedText}
                <span className="typing-cursor">|</span>
            </div>

            <style>{`
                .typing-intro-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: #050505;
                    z-index: 2500;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0 20px;
                    box-sizing: border-box;
                    font-family: 'Courier New', Courier, monospace;
                    animation: fadeOutIntro 1.5s ease-in-out forwards;
                    animation-delay: calc((${text.length} * 75ms) + 3000ms);
                }
                .typing-text-box {
                    font-size: 24px;
                    color: #ffffff;
                    font-weight: bold;
                    letter-spacing: 2px;
                    text-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
                    white-space: normal;
                    text-align: center;
                }
                .typing-cursor {
                    display: inline-block;
                    margin-left: 4px;
                    color: #ffffff;
                    animation: blinkCursor 0.7s infinite alternate;
                }
                @keyframes blinkCursor {
                    0% { opacity: 0; }
                    100% { opacity: 1; }
                }
                @keyframes fadeOutIntro {
                    0% { opacity: 1; }
                    100% { opacity: 0; pointer-events: none; visibility: hidden; }
                }
                @media (max-width: 768px) {
                    .typing-text-box {
                    font-size: 18px;
                    letter-spacing: 1px;
                    max-width: 100%;
                    }
                }
            `}</style>
        </div>
    );
}

export default ChapterIntro;
