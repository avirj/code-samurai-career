import React, { useState } from "react";
import Mission from "../../components/Mission/Mission";
import ChapterDetails from "../../assets/data/chapter.json"

function Innoventes({ onFinish, onShieldUnlocked }) {
    const missionTitle = "Chapter : Innoventes Technologies, 2021";

    return (
        <Mission
            missionTitle={missionTitle}
            tasks={ChapterDetails.Innoventes.tasks}
            chapterPowers={ChapterDetails.Innoventes.skillsUnlocked}
            onFinish={onFinish}
            onShieldUnlocked={onShieldUnlocked}
        />
    );
}

export default Innoventes;
