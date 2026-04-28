// system/PriorityEngine.ts
// Claude's domain — Priority validation logic

export const PRIORITY = {
  EMERGENCY: 1,
  CALENDAR:  2,
  DETECTED:  3,
  SYSTEM:    4,
} as const;

export type PriorityLevel = typeof PRIORITY[keyof typeof PRIORITY];

export const calculatePriority = (event: any): PriorityLevel => {
  // Emergency always wins
  if (event.type === 'emergency')          return PRIORITY.EMERGENCY;
  if (event.payload?.isEmergency === true) return PRIORITY.EMERGENCY;

  // Time-sensitive calendar events
  if (event.type === 'calendar')           return PRIORITY.CALENDAR;

  // Pattern/behavior detections
  if (event.type === 'detected')           return PRIORITY.DETECTED;

  // Everything else
  return PRIORITY.SYSTEM;
};

export const isHigherPriority = (
  incoming: PriorityLevel,
  current:  PriorityLevel
): boolean => incoming < current;