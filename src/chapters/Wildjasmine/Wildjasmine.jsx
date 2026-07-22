import React, { useState } from "react";
import Mission from "../../components/Mission/Mission";
import careerData from "../../assets/data/careerData.json"

function Wildjasmine({ onFinish, onShieldUnlocked }) {
    const missionTitle = "Chapter : Wildjasmine Technologies, 2018";

    return (
        <Mission
            missionTitle={missionTitle}
            tasks={careerData.WildJasmine.tasks}
            chapterPowers={careerData.WildJasmine.achievementsUnlocked}
            onFinish={onFinish}
            onShieldUnlocked={onShieldUnlocked}
        />
    );
}

export default Wildjasmine;
