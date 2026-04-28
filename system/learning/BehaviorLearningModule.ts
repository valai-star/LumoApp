// system/learning/BehaviorLearningModule.ts

import { getLast30Days } from "../../observability/DecisionLog";
import { getTrustProfile, RelationshipPhase, updateTrustScores } from "../contract/TrustEngine";
import { PatternExtractor } from "./PatternExtractor";
import { PreferenceModel } from "./PreferenceModel";

// ------------------------------------------------------------
// ACTION TIERS (Claude’s definitions)
// ------------------------------------------------------------
export enum ActionTier {
  TIER_0_EMERGENCY   = 0, // Always locked to safety
  TIER_1_CRITICAL    = 1, // Always requires consent
  TIER_2_CONVENIENCE = 2, // Allowed after Phase 2
  TIER_3_AUTONOMOUS  = 3, // 🔒 Locked until 14 days
}

const MIN_DAYS_FOR_AUTONOMOUS = 14;

// ------------------------------------------------------------
// TIER‑3 AUTONOMY GATE
// ------------------------------------------------------------
export const isTier3Allowed = (
  userId: string
): {
  allowed: boolean;
  reason: string;
  daysRemaining: number;
} => {
  const profile = getTrustProfile(userId);

  const daysRemaining = Math.max(
    0,
    MIN_DAYS_FOR_AUTONOMOUS - profile.daysActive
  );

  // Not enough days of usage
  if (profile.daysActive < MIN_DAYS_FOR_AUTONOMOUS) {
    return {
      allowed: false,
      reason: "INSUFFICIENT_DATA",
      daysRemaining,
    };
  }

  // Still in Phase 1 (Awareness)
  if (profile.phase === RelationshipPhase.AWARENESS) {
    return {
      allowed: false,
      reason: "AWARENESS_PHASE_ACTIVE",
      daysRemaining,
    };
  }

  // Consistency too low
  if (profile.consistencyScore < 0.75) {
    return {
      allowed: false,
      reason: "CONSISTENCY_TOO_LOW",
      daysRemaining: 0,
    };
  }

  return {
    allowed: true,
    reason: "TRUST_ESTABLISHED",
    daysRemaining: 0,
  };
};

// ------------------------------------------------------------
// MAIN BLM CLASS (MERGED VERSION)
// ------------------------------------------------------------
export class BehaviorLearningModule {
  static async runLearningCycle(userId: string) {
    try {
      const logs = await getLast30Days(userId);
      if (!logs || logs.length === 0) return;

      // 1. Extract patterns
      const patterns = PatternExtractor.extract(logs);

      // 2. Update preference model
      PreferenceModel.updateFromPatterns(patterns);

      // 3. Update trust engine
      updateTrustScores(userId, patterns);

      // --------------------------------------------------------
      // 4. TIER‑3 AUTONOMY CHECK (Claude’s logic)
      // --------------------------------------------------------
      const tier3Check = isTier3Allowed(userId);

      if (!tier3Check.allowed) {
        // Log the block (Phase‑1 safe)
        console.log("[BLM] Tier‑3 autonomy blocked:", tier3Check.reason);

        // Phase‑1: We do NOT generate dynamic rules yet.
        // We simply stop Tier‑3 progression.
        return;
      }

      // --------------------------------------------------------
      // 5. (PHASE‑2+) Dynamic rule generation placeholder
      // --------------------------------------------------------
      // In Phase‑1, we do NOT generate autonomous rules.
      // This is reserved for AdaptationEngine in Phase‑2.
      //
      // Example placeholder:
      // generateDynamicRules(userId, patterns);

    } catch (err) {
      console.warn("BLM Learning Cycle Error:", err);
    }
  }
}
