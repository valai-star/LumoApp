// Sensor Engine (Gemini Signals)
// Collects raw device/environment signals.
// NEVER interprets meaning. Only forwards to Orchestrator.

export class SensorEngine {
  constructor(orchestrator) {
    this.orchestrator = orchestrator;
  }

  sendSignal(type, data) {
    this.orchestrator.receiveFromGemini({
      type: "detected",
      payload: { type, data }
    });
  }
}
