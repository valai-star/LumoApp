// system/voice/ToneEngine.ts

import { ResponseContextManager } from "../context/ResponseContext";

export class ToneEngine {
  static getToneStyle() {
    const ctx = ResponseContextManager.get();

    switch (ctx.proactivityLevel) {
      case 1:
        return {
          style: "careful",
          verbosity: "medium",
          initiative: "low",
        };

      case 2:
        return {
          style: "balanced",
          verbosity: "medium-low",
          initiative: "medium",
        };

      case 3:
        return {
          style: "confident",
          verbosity: "low",
          initiative: "high",
        };

      default:
        return {
          style: "careful",
          verbosity: "medium",
          initiative: "low",
        };
    }
  }
}