// system/learning/PatternExtractor.ts
import { DecisionLogEntry } from "../../observability/DecisionLog";

export type BehaviorPattern = {
  type: string;
  confidence: number;
  metadata?: Record<string, any>;
};

export class PatternExtractor {
  static MIN_DATA_POINTS = 10;

  static extract(logs: DecisionLogEntry[]): BehaviorPattern[] {
    if (logs.length < this.MIN_DATA_POINTS) return [];

    const patterns: BehaviorPattern[] = [];

    // Example: morning reminder ignore pattern
    const morningIgnores = logs.filter(
      (l) => l.action === "reminder" && l.response === "ignored" && l.hour < 12
    );

    if (morningIgnores.length >= this.MIN_DATA_POINTS) {
      patterns.push({
        type: "ignores_morning_reminders",
        confidence: morningIgnores.length / logs.length,
      });
    }

    // Add more pattern rules here…

    return patterns;
  }
}
