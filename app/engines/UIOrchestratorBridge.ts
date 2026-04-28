// app/engines/UIOrchestratorBridge.ts
import { Orchestrator } from "../../services/Orchestrator";
import { useEventStore } from "../../store/useEventStore";

let orchestrator: Orchestrator | null = null;

export function initOrchestrator() {
  if (!orchestrator) {
    orchestrator = new Orchestrator();

    // Register UI callback
    orchestrator.registerUICallback((event) => {
      const addEvent = useEventStore.getState().addEvent;
      addEvent(event);
    });
  }

  return orchestrator;
}
