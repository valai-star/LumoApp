// system/decision/ActionDecisionEngine.ts

export type ActionDecision = {
  action: string;
  risk: "low" | "medium" | "high";
  requiresConsent: boolean;
  reason: string;
};

export class ActionDecisionEngine {
  static evaluate(intent: string): ActionDecision {
    // basic rule set (you can upgrade later with ML/BLM)
    
    if (intent.includes("order") || intent.includes("buy")) {
      return {
        action: "PURCHASE",
        risk: "medium",
        requiresConsent: true,
        reason: "Financial action requires approval",
      };
    }

    if (intent.includes("schedule") || intent.includes("calendar")) {
      return {
        action: "CALENDAR_UPDATE",
        risk: "low",
        requiresConsent: false,
        reason: "Safe scheduling operation",
      };
    }

    if (intent.includes("call") || intent.includes("cancel")) {
      return {
        action: "HIGH_IMPACT",
        risk: "high",
        requiresConsent: true,
        reason: "Direct external impact",
      };
    }

    return {
      action: "ASSIST",
      risk: "low",
      requiresConsent: false,
      reason: "General assistance",
    };
  }
}