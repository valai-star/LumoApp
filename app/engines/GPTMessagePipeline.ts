import { LumoEvent } from "../../store/useEventStore";
import { ResponseContextManager } from "../../system/context/ResponseContext";
import { ToneEngine } from "../../system/voice/ToneEngine";

/**
 * =========================================================
 * LUMO GPT MESSAGE PIPELINE (UI → GPT → UI COORDINATION LAYER)
 * =========================================================
 *
 * This file does NOT render UI.
 * It coordinates:
 * - Event → GPT request
 * - GPT → UI message routing
 * - Context-aware prompt shaping
 *
 * All intelligence lives in backend / GPT layer.
 * This is the orchestration bridge only.
 */

/**
 * ---------------------------------------------------------
 * STEP 1: SEND EVENT → GPT (QUESTION GENERATION)
 * ---------------------------------------------------------
 */
export async function sendToGPTForQuestion(event: LumoEvent) {
  const ctx = ResponseContextManager.get();
  const tone = ToneEngine.getToneStyle();

  const payload = {
    eventId: event.id,
    type: event.type,
    data: event.data,

    // 🧠 CONTEXT INJECTION
    context: ctx,

    // 🎭 TONE CONTROL
    tone,

    // 🧠 SYSTEM INSTRUCTION FOR GPT
    instruction: `
You are Lumo, a proactive personal assistant.

Rules:
- Always respect user approval (ConsentGate required for actions)
- Reduce cognitive load
- Speak naturally, like a human assistant
- Never act without confirmation if risk is medium or high
- Adapt tone based on proactivity level

Proactivity Level: ${ctx.proactivityLevel}
Tone Style: ${tone.style}
Initiative Level: ${tone.initiative}
    `,
  };

  console.log("📤 Sending event to GPT (question phase):", payload);

  // TODO: replace with API call
  // await api.post("/gpt/question", payload);
}

/**
 * ---------------------------------------------------------
 * STEP 2: SEND USER RESULT → GPT (CONFIRMATION PHASE)
 * ---------------------------------------------------------
 */
export async function sendToGPTForConfirmation(
  event: LumoEvent,
  result: any
) {
  const ctx = ResponseContextManager.get();
  const tone = ToneEngine.getToneStyle();

  const payload = {
    eventId: event.id,
    type: event.type,
    userResult: result,

    context: ctx,
    tone,

    instruction: `
You are Lumo confirming an action outcome.

Rules:
- Confirm actions naturally and briefly
- Reinforce trust
- Do not repeat system logic
- Keep tone aligned with user familiarity level

Proactivity Level: ${ctx.proactivityLevel}
    `,
  };

  console.log("📤 Sending event to GPT (confirmation phase):", payload);

  // TODO: replace with API call
  // await api.post("/gpt/confirm", payload);
}

/**
 * ---------------------------------------------------------
 * STEP 3: GPT → UI (QUESTION MESSAGE ARRIVES)
 * ---------------------------------------------------------
 */
export function handleGPTQuestionMessage(
  eventId: string,
  message: string
) {
  const { currentEvent, updateEventStatus } =
    require("../../store/useEventStore").useEventStore.getState();

  if (!currentEvent || currentEvent.id !== eventId) return;

  // UI SHOULD DISPLAY THIS MESSAGE
  updateEventStatus("AWAITING_USER_RESPONSE");

  console.log("🧠 GPT Question Received:", message);
}

/**
 * ---------------------------------------------------------
 * STEP 4: GPT → UI (CONFIRMATION MESSAGE ARRIVES)
 * ---------------------------------------------------------
 */
export function handleGPTConfirmationMessage(
  eventId: string,
  message: string
) {
  const { currentEvent } =
    require("../../store/useEventStore").useEventStore.getState();

  if (!currentEvent || currentEvent.id !== eventId) return;

  console.log("🧠 GPT Confirmation Received:", message);
}

/**
 * =========================================================
 * 🧠 PIPELINE HOOK (NEW — THIS IS WHAT YOU WERE MISSING)
 * =========================================================
 *
 * This is the REAL bridge between:
 * Event System → GPT Pipeline → ResponseContext → UI
 */

export function buildLumoGPTPipeline(event: LumoEvent) {
  const ctx = ResponseContextManager.get();
  const tone = ToneEngine.getToneStyle();

  return {
    eventId: event.id,

    // core event
    event,

    // system state injection
    context: ctx,
    tone,

    // prompt builder (this is what GPT actually consumes)
    prompt: {
      system: `
You are Lumo, a personal AI assistant.

You reduce mental load, organize life, and proactively help the user.

You ALWAYS:
- Respect user approval
- Use ConsentGate before high-risk actions
- Adapt tone based on trust level

Current State:
- Proactivity Level: ${ctx.proactivityLevel}
- Tone Style: ${tone.style}
- Initiative: ${tone.initiative}
      `,

      userInput: event.data,

      metadata: {
        eventType: event.type,
        eventId: event.id,
      },
    },

    // lifecycle hooks (future expansion ready)
    lifecycle: {
      onSend: () => sendToGPTForQuestion(event),
      onConfirm: (result: any) =>
        sendToGPTForConfirmation(event, result),
    },
  };
}