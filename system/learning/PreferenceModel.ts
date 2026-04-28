// system/learning/PreferenceModel.ts
import { BehaviorPattern } from "./PatternExtractor";

const storage = new MMKV({ id: "preference-model" });

export type UserPreferences = {
  proactivityLevel: 1 | 2 | 3;
  prefersVoice: boolean;
  ignoresMorningReminders: boolean;
};

export class PreferenceModel {
  static KEY = "user-preferences";

  static get(): UserPreferences {
    const raw = storage.getString(this.KEY);
    return raw ? JSON.parse(raw) : {
      proactivityLevel: 1,
      prefersVoice: false,
      ignoresMorningReminders: false,
    };
  }

  static save(prefs: UserPreferences) {
    storage.set(this.KEY, JSON.stringify(prefs));
  }

  static updateFromPatterns(patterns: BehaviorPattern[]) {
    const prefs = this.get();

    for (const p of patterns) {
      if (p.type === "ignores_morning_reminders") {
        prefs.ignoresMorningReminders = true;
      }
    }

    // Example: adjust proactivity level
    prefs.proactivityLevel = this.calculateProactivity(patterns);

    this.save(prefs);
  }

  private static calculateProactivity(patterns: BehaviorPattern[]): 1 | 2 | 3 {
    const acceptanceRate = patterns.find((p) => p.type === "high_acceptance_rate");
    if (!acceptanceRate) return 1;

    if (acceptanceRate.confidence > 0.7) return 3;
    if (acceptanceRate.confidence > 0.4) return 2;
    return 1;
  }
}
