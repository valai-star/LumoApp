// Lumo Orchestrator Engine (Main Brain)
// Claude, GPT, and Gemini only send signals.
// The Orchestrator enforces priority, safety, consent, and conflict rules.
// The Orchestrator never decides actions — it only routes and waits for approval.

import { ObservabilityHub } from "../observability/ObservabilityHub";
import { toSafety } from "../services/EmergencyRouter";
import { enqueueEvent, getNextEvent } from "../services/EventQueue";
import { toMemory } from "../services/MemoryRouter";
import { PRIORITY } from "../services/PriorityEngine";
import { safetyCheck } from "../services/SafetyGate";
import { toUI } from "../services/UIRouter";
import { processSignalWithConfidence } from "../system/contract/ConfidenceFilter";
import { ConsentGate } from "../system/contract/ConsentGate";
import { TrustEngine } from "../system/contract/TrustEngine";
import { EventBus } from "../system/event/EventBus";

// NEW — Tier‑3 autonomy imports
import {
  ActionTier,
  isTier3Allowed
} from "../system/learning/BehaviorLearningModule";

export class Orchestrator {
  constructor() {
    this.eventLoop();

    // Subscribe to fused events from FusionEngine
    EventBus.subscribe("fused_event", (event) => this.routeEvent(event));
  }

  // ------------------------------------------------------------
  // 1. INPUT RECEIVERS
  // ------------------------------------------------------------

  receiveFromClaude(event) {
    this.routeEvent({
      source: "claude",
      type: event.type,
      payload: event.payload,
      priority: event.priority ?? PRIORITY.SYSTEM,
    });
  }

  receiveFromGPT(dialogue) {
    this.routeEvent({
      source: "gpt",
      type: "system",
      payload: dialogue,
      priority: PRIORITY.SYSTEM,
    });
  }

  receiveFromGemini(signal) {
    const passed = processSignalWithConfidence(signal);
    if (!passed) return;

    this.routeEvent({
      source: "gemini",
      type: "detected",
      payload: signal,
      priority: PRIORITY.DETECTED,
    });
  }

  // ------------------------------------------------------------
  // 2. PRIORITY ENFORCER
  // ------------------------------------------------------------

  routeEvent(event) {
    switch (event.type) {
      case "emergency":
        event.priority = PRIORITY.EMERGENCY;
        break;
      case "calendar":
        event.priority = PRIORITY.CALENDAR;
        break;
      case "detected":
        event.priority = PRIORITY.DETECTED;
        break;
      default:
        event.priority = PRIORITY.SYSTEM;
    }

    enqueueEvent(event);
  }

  // ------------------------------------------------------------
  // 3. CONSENT + SAFETY + TRUST + TIER‑3 AUTONOMY
  // ------------------------------------------------------------

  async processEvent(event) {
    ObservabilityHub.log("orchestrator_received", event);

    // ------------------------------------------------------------
    // A. TIER‑3 AUTONOMY GATE (Claude’s logic)
    // ------------------------------------------------------------
    if (event.tier === ActionTier.TIER_3_AUTONOMOUS) {
      const tier3Check = isTier3Allowed(event.userId);

      if (!tier3Check.allowed) {
        // Downgrade to Tier‑2 suggestion
        event.tier = ActionTier.TIER_2_CONVENIENCE;
        event.payload = {
          ...event.payload,
          downgradedFrom: ActionTier.TIER_3_AUTONOMOUS,
          reason: tier3Check.reason,
        };

        ObservabilityHub.log("tier3_downgraded_to_tier2", {
          event,
          reason: tier3Check.reason,
        });
      }
    }

    // ------------------------------------------------------------
    // B. SAFETY FIRST
    // ------------------------------------------------------------
    if (!safetyCheck(event)) {
      ObservabilityHub.log("blocked_by_safety", event);
      return;
    }

    // ------------------------------------------------------------
    // C. TRUST CHECK
    // ------------------------------------------------------------
    const trust = TrustEngine.getTrustLevel(event?.userId);
    if (!trust || trust <= 0) {
      ObservabilityHub.log("blocked_by_trust", {
        reason: "Insufficient trust level",
        event,
      });
      return;
    }

    // ------------------------------------------------------------
    // D. CONSENT CHECK (CRITICAL)
    // ------------------------------------------------------------
    const consent = await ConsentGate.verify(event);
    if (!consent.allowed) {
      ObservabilityHub.log("blocked_by_consent", consent.reason);
      return;
    }

    // ------------------------------------------------------------
    // E. EMERGENCY OVERRIDE
    // ------------------------------------------------------------
    if (event.type === "emergency") {
      ObservabilityHub.log("emergency_override", event);
      toSafety(event);
      return;
    }

    // ------------------------------------------------------------
    // F. TIER‑2 GRACE WINDOW
    // ------------------------------------------------------------
    if (consent.tier === 2) {
      ObservabilityHub.log("tier2_grace_window_start", event);

      const canceled = await this.runGraceWindow(event);
      if (canceled) {
        ObservabilityHub.log("tier2_canceled", event);
        return;
      }

      ObservabilityHub.log("tier2_expired_execute", event);
    }

    // ------------------------------------------------------------
    // G. ALWAYS ROUTE TO UI FIRST (Suggest → Never Decide)
    // ------------------------------------------------------------
    toUI(event);

    // ------------------------------------------------------------
    // H. MEMORY SAVE ONLY IF USER APPROVES
    // ------------------------------------------------------------
    if (event.userApproved === true) {
      ObservabilityHub.log("memory_save", event);
      toMemory(event);
    }
  }

  // ------------------------------------------------------------
  // 4. TIER‑2 GRACE WINDOW
  // ------------------------------------------------------------

  async runGraceWindow(event) {
    // UI will show countdown; user can cancel
    // Placeholder: always proceed
    return false;
  }

  // ------------------------------------------------------------
  // 5. EVENT LOOP
  // ------------------------------------------------------------

  async eventLoop() {
    setInterval(async () => {
      const event = getNextEvent();
      if (event) await this.processEvent(event);
    }, 500);
  }
}
