import React, { useState } from "react";
import Mission from "../../components/Mission/Mission";
import ChapterDetails from "../../assets/data/chapter.json"

function Hcl({ onFinish, onShieldUnlocked }) {
    const missionTitle = "Chapter : Hcl Tech, 2022";

    return (
        <Mission
            missionTitle={missionTitle}
            tasks={ChapterDetails.HCL.tasks}
            chapterPowers={ChapterDetails.HCL.skillsUnlocked}
            onFinish={onFinish}
            onShieldUnlocked={onShieldUnlocked}
        />
    );
}

export default Hcl;
