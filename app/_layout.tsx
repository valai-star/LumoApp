import { Stack } from "expo-router";
import { useEffect, useState } from "react";

import { initInterruptionEngine } from "./engines/InterruptionEngine";
import { initSpeedGuard } from "./engines/SpeedGuard";
import { initOrchestrator } from "./engines/UIOrchestratorBridge";

import SuggestionCard from "./components/SuggestionCard";

// 🧠 NEW: Lumo Intelligence Layer
import { buildLumoGPTPipeline } from "./services/GPTMessagePipeline";
import { ResponseContextManager } from "./system/context/ResponseContext";

export default function RootLayout() {
  const [event, setEvent] = useState<any>(null);

  useEffect(() => {
    /**
     * =========================================================
     * 🧠 1. INITIALIZE LUMO SYSTEM CONTEXT (CRITICAL ADDITION)
     * =========================================================
     * This ensures every engine shares the same "brain state"
     */
    ResponseContextManager.create({
      intent: "session_start",
      tone: "level_1",
      userProfile: {},
      eventType: "SYSTEM",
      proactivityLevel: 1,
      timestamp: Date.now(),
    });

    /**
     * =========================================================
     * 🧠 2. START ORCHESTRATOR (EVENT BRAIN)
     * =========================================================
     */
    const orchestrator = initOrchestrator();

    /**
     * =========================================================
     * 🧠 3. UI EVENT CALLBACK (ENHANCED WITH LUMO PIPELINE HOOK)
     * =========================================================
     */
    orchestrator.registerUICallback((incomingEvent) => {
      setEvent(incomingEvent);

      // 🧠 NEW: attach event into GPT pipeline (context-aware prep)
      const pipeline = buildLumoGPTPipeline(incomingEvent);

      console.log("🧠 Lumo Pipeline Initialized:", {
        eventId: pipeline.eventId,
        tone: pipeline.tone,
        context: pipeline.context,
      });

      // optional: trigger GPT question generation immediately
      pipeline.lifecycle.onSend();
    });

    /**
     * =========================================================
     * 🧠 4. START SYSTEM ENGINES
     * =========================================================
     */
    initSpeedGuard();
    initInterruptionEngine();
  }, []);

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />

      {event && (
        <SuggestionCard
          event={event}
          onApprove={() => {
            /**
             * =========================================================
             * 🧠 USER APPROVAL FLOW (NOW HOOKED TO LUMO CONTEXT)
             * =========================================================
             */
            event.userApproved = true;

            // update system context if needed
            ResponseContextManager.update({
              intent: "user_approved_action",
            });

            setEvent(null);
          }}
          onDismiss={() => {
            setEvent(null);
          }}
        />
      )}
    </>
  );
}