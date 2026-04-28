type LumoState = "idle" | "listening" | "thinking" | "speaking";

export const MicroExpressionEngine = {

  getExpression(state: LumoState) {
    switch (state) {

      case "idle":
        return {
          eyes: "soft",
          blinkRate: 0.2,
          headTilt: 0,
          breathing: "slow"
        };

      case "listening":
        return {
          eyes: "focused",
          blinkRate: 0.1,
          headTilt: randomTilt(),
          breathing: "steady"
        };

      case "thinking":
        return {
          eyes: "slight_squint",
          blinkRate: 0.3,
          headTilt: randomTilt(),
          breathing: "pause_then_resume"
        };

      case "speaking":
        return {
          eyes: "engaged",
          blinkRate: 0.15,
          headTilt: 0,
          breathing: "natural"
        };
    }
  }
};

function randomTilt() {
  return Math.random() > 0.7 ? (Math.random() * 10 - 5) : 0;
}