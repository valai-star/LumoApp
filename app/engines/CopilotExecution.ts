// /services/CopilotExecution.ts
import { LumoEvent, useEventStore } from "../../store/useEventStore";


export async function executeAction(event: LumoEvent) {
  const { updateEventStatus } = useEventStore.getState();

  updateEventStatus("EXECUTING");

  try {
    // COPILOT RULE:
    // Only execute actions. No user-facing text here.

    let result: any = null;

    switch (event.type) {
      case "OPEN_SCREEN":
        // e.g., navigate to a screen
        // Navigation logic goes here
        result = { ok: true };
        break;

      case "TRIGGER_SAFETY_FLOW":
        // e.g., start SpeedGuard, show SafetyAlert, etc.
        result = { ok: true };
        break;

      case "UPDATE_SETTINGS":
        // e.g., toggle a setting in a store
        result = { ok: true };
        break;

      default:
        result = { ok: false, reason: "UNKNOWN_EVENT_TYPE" };
        break;
    }

    return result;
  } catch (e: any) {
    useEventStore.getState().setError(e?.message ?? "Execution error");
    throw e;
  }
}
