import React, { useState } from "react";
import Mission from "../../components/Mission/Mission";
import ChapterDetails from "../../assets/data/chapter.json"

function Wildjasmine({ onFinish, onShieldUnlocked }) {
    const missionTitle = "Chapter : Wildjasmine Technologies, 2018";

    return (
        <Mission
            missionTitle={missionTitle}
            tasks={ChapterDetails.WildJasmine.tasks}
            chapterPowers={ChapterDetails.WildJasmine.skillsUnlocked}
            onFinish={onFinish}
            onShieldUnlocked={onShieldUnlocked}
        />
    );
}

export default Wildjasmine;
