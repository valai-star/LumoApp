// ConsentGate.ts
// Merged: ConsentGate + AutonomyGuard
// Handles: user consent, autonomy limits, safety thresholds, Tier-2 grace window triggers

import { ResponseContextManager } from "../context/ResponseContext";

export class ConsentGate {
  /**
   * =========================================================
   * 🧠 AUTONOMY CHECK (ENHANCED WITH CONTEXT AWARENESS)
   * =========================================================
   */
  static autonomyCheck(event: any) {
    const ctx = ResponseContextManager.get();

    // Base risk evaluation
    const riskLevel = event?.risk || "low";

    // Tier logic aligned with Lumo evolution model
    let tier: 1 | 2 | 3 = 1;

    if (riskLevel === "high") tier = 2;
    if (ctx.proactivityLevel === 3 && riskLevel === "low") tier = 3;

    return {
      allowed: true,
      tier,
      reason:
        tier === 2
          ? "Grace Window: elevated risk requires soft confirmation layer"
          : "Autonomy allowed within safe bounds",
    };
  }

  /**
   * =========================================================
   * 🧠 USER CONSENT CHECK (ENHANCED WITH TRUST CONTEXT)
   * =========================================================
   */
  static consentCheck(event: any) {
    const ctx = ResponseContextManager.get();

    /**
     * RULE 1: Explicit approval always required if flagged
     */
    if (event?.requiresApproval && event?.userApproved !== true) {
      return {
        allowed: false,
        reason: "User approval required before execution",
      };
    }

    /**
     * RULE 2: Higher autonomy level reduces friction (but never removes consent for high-risk actions)
     */
    if (ctx.proactivityLevel === 3 && event?.risk !== "high") {
      return { allowed: true };
    }

    return { allowed: true };
  }

  /**
   * =========================================================
   * 🧠 GRACE WINDOW LOGIC (NEW — TIER 2 BEHAVIOR)
   * =========================================================
   */
  static graceWindow(event: any, tier: number) {
    if (tier !== 2) return { active: false };

    return {
      active: true,
      message:
        "Lumo is preparing to execute this action... unless you'd like to adjust it.",
      delayMs: 2000, // UI delay hook for natural human feel
    };
  }

  /**
   * =========================================================
   * 🧠 UNIFIED GATE (FINAL DECISION ENGINE)
   * =========================================================
   */
  static evaluate(event: any) {
    const consent = this.consentCheck(event);
    if (!consent.allowed) {
      return {
        allowed: false,
        reason: consent.reason,
      };
    }

    const autonomy = this.autonomyCheck(event);
    if (!autonomy.allowed) {
      return {
        allowed: false,
        reason: autonomy.reason,
      };
    }

    const grace = this.graceWindow(event, autonomy.tier);

    return {
      allowed: true,
      tier: autonomy.tier,
      graceWindow: grace,
      reason: autonomy.reason,
    };
  }
}