import React, { useState } from "react";
import Mission from "../../components/Mission/Mission";
import careerData from "../../assets/data/careerData.json"

function Hcl({ onFinish, onShieldUnlocked }) {
    const missionTitle = "Chapter : Hcl Tech, 2022";

    return (
        <Mission
            missionTitle={missionTitle}
            tasks={careerData.HCL.tasks}
            chapterPowers={careerData.HCL.achievementsUnlocked}
            onFinish={onFinish}
            onShieldUnlocked={onShieldUnlocked}
        />
    );
}

export default Hcl;
