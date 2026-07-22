import "./Samurai.css";

function Samurai({ state }) {
  let spriteClass = "";
  switch (state) {
    case "walking":
      spriteClass = "sprite-walk";
      break;
    case "power":
      spriteClass = "sprite-power";
      break;
    case "skillLevel1":
      spriteClass = "sprite-skillLevel1";
      break;
    case "standWithSword":
      spriteClass = "sprite-standWithSword";
      break;
    case "fighting":
      spriteClass = "sprite-fighting";
      break;
    default:
      spriteClass = "sprite-stand";
  }

  return (
    <div className="samurai-window center">
      <div className={spriteClass}></div>
    </div>
  );
}

export default Samurai;
