// system/SuggestionScheduler.ts
// Claude's domain — When to suggest

type ScheduledSuggestion = {
  id:          string;
  event:       any;
  scheduledAt: string;
  expiresAt:   string;
  sent:        boolean;
};

const scheduledItems: ScheduledSuggestion[] = [];

export const scheduleSuggestion = (
  event:      any,
  delayMs:    number,
  expiryMs:   number
): void => {
  const now = Date.now();
  scheduledItems.push({
    id:          crypto.randomUUID(),
    event,
    scheduledAt: new Date(now + delayMs).toISOString(),
    expiresAt:   new Date(now + expiryMs).toISOString(),
    sent:        false,
  });
};

export const getReadySuggestions = (): any[] => {
  const now = new Date();
  return scheduledItems.filter(item => {
    const scheduled = new Date(item.scheduledAt);
    const expires   = new Date(item.expiresAt);
    return (
      !item.sent      &&
      now >= scheduled &&
      now <= expires
    );
  });
};

export const markSent = (id: string): void => {
  const item = scheduledItems.find(i => i.id === id);
  if (item) item.sent = true;
};

// Silence rules enforced here
export const shouldSuppress = (
  context: any
): boolean => {
  if (context.userState === 'SLEEPING')      return true;
  if (context.userState === 'BUSY')          return true;
  if (context.timeBlock  === 'MORNING')      return true;
  if (context.ignoredCount >= 3)             return true;
  return false;
};