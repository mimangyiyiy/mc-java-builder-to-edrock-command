import { u as e } from "../chunks/sounds-BdkkHFcS.js";
function t() {
  const a = e();
  return {
    enabled: a.enabled,
    play: a.play,
    playSound: a.play,
    playVariant: (n) => a.play(n === "primary" ? "button" : "click"),
    playSoundType: (n) => a.play(n === "primary" ? "button" : "click"),
    setEnabled: a.setEnabled,
    setSoundEnabled: a.setEnabled
  };
}
export {
  t as useSound
};
//# sourceMappingURL=useSound.js.map
