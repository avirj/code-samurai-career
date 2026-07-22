import React, { useState } from "react";
import Mission from "../../components/Mission/Mission";
import careerData from "../../assets/data/careerData.json"

function Innoventes({ onFinish, onShieldUnlocked }) {
    const missionTitle = "Chapter : Innoventes Technologies, 2021";

    return (
        <Mission
            missionTitle={missionTitle}
            tasks={careerData.Innoventes.tasks}
            chapterPowers={careerData.Innoventes.achievementsUnlocked}
            onFinish={onFinish}
            onShieldUnlocked={onShieldUnlocked}
        />
    );
}

export default Innoventes;
