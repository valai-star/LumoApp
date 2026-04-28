// system/EmergencyRouter.ts
// Claude's domain — Emergency escalation logic

type EmergencyStep = 1 | 2 | 3;

type EmergencyPayload = {
  userId:     string;
  reason:     string;
  confidence: number;
  timestamp:  string;
  step?:      EmergencyStep;
};

export const toSafety = (event: any): void => {
  const step: EmergencyStep =
    event.payload?.step ?? 1;
  routeEmergencyStep(step, event.payload);
};

const routeEmergencyStep = (
  step:    EmergencyStep,
  payload: EmergencyPayload
): void => {
  switch (step) {
    // Step 1 — Ask user gently
    case 1:
      triggerWellnessCheck(payload);
      break;

    // Step 2 — Notify guardian
    case 2:
      notifyGuardian(payload);
      break;

    // Step 3 — Contact emergency services
    case 3:
      contactEmergencyServices(payload);
      break;
  }
};

const triggerWellnessCheck = (
  payload: EmergencyPayload
): void => {
  // GPT shapes the message
  // "Hey, are you okay?"
  dispatchToGPT({
    template:  'WELLNESS_CHECK_STEP_1',
    userId:    payload.userId,
    timestamp: payload.timestamp,
  });
};

const notifyGuardian = (
  payload: EmergencyPayload
): void => {
  // Only contacts Trusted Circle
  dispatchToGPT({
    template:  'WELLNESS_CHECK_STEP_2',
    userId:    payload.userId,
    timestamp: payload.timestamp,
  });
};

const contactEmergencyServices = (
  payload: EmergencyPayload
): void => {
  // Fire/Medical ONLY — no police by default
  dispatchToGPT({
    template:  'WELLNESS_CHECK_STEP_3',
    userId:    payload.userId,
    timestamp: payload.timestamp,
  });
};

// Always goes through GPT for human language
const dispatchToGPT = (message: any): void => {
  console.log('[EmergencyRouter] → GPT:', message);
};