// system/context/ResponseContext.ts

export type ResponseContext = {
  intent: string;
  tone: "level_1" | "level_2" | "level_3";
  userProfile: {
    name?: string;
    preferences?: Record<string, any>;
  };
  eventType: "EMERGENCY" | "CALENDAR" | "DETECTED" | "SYSTEM" | "GENERAL";
  proactivityLevel: 1 | 2 | 3;
  timestamp: number;
};

export class ResponseContextManager {
  private static current: ResponseContext | null = null;

  static create(ctx: ResponseContext) {
    this.current = ctx;
  }

  static get(): ResponseContext {
    if (!this.current) {
      return {
        intent: "unknown",
        tone: "level_1",
        userProfile: {},
        eventType: "SYSTEM",
        proactivityLevel: 1,
        timestamp: Date.now(),
      };
    }
    return this.current;
  }

  static update(partial: Partial<ResponseContext>) {
    if (!this.current) return;
    this.current = { ...this.current, ...partial };
  }
}