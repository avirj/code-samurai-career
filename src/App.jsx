import { useState } from "react";
import Intro from "./chapters/Intro/Intro";
import ChapterOne from "./chapters/Chapter1/Chapter1";
import Wildjasmine from "./chapters/Wildjasmine/Wildjasmine";
import Badge from "./components/Badge/Badge";
import Innoventes from "./chapters/Innoventes/Innoventes";
import Hcl from "./chapters/Hcl/Hcl";
import Upcoming from "./chapters/Upcoming/Upcoming";

function App() {
  const [scene, setScene] = useState("intro");
  const [shieldCount, setShieldCount] = useState(0);

  const incrementShields = () => {
    setShieldCount((prev) => prev + 1);
  };

  return (
    <div style={{ position: "relative", width: "100vw", height: "100vh" }}>
      <Badge count={shieldCount} />

      {scene === "intro" && <Intro onFinish={() => setScene("chapterOne")} />}
      {scene === "chapterOne" && (
        <ChapterOne
          onFinish={() => setScene("wildjasmine")}
          onShieldUnlocked={incrementShields}
        />
      )}
      {scene === "wildjasmine" && (
        <Wildjasmine
          onShieldUnlocked={incrementShields}
          onFinish={() => setScene("innoventes")}
        />
      )}
      {scene === "innoventes" && (
        <Innoventes
          onShieldUnlocked={incrementShields}
          onFinish={() => setScene("hcl")}
        />
      )}
      {scene === "hcl" && (
        <Hcl
          onShieldUnlocked={incrementShields}
          onFinish={() => setScene("upcoming")}
        />
      )}
      {scene === "upcoming" && (
        <Upcoming/>
      )}
    </div>
  );
}

export default App;
