// observability/DecisionLog.ts
// Claude's domain — Every decision logged

type DecisionEntry = {
  id:           string;
  timestamp:    string;
  eventType:    string;
  decision:     'APPROVED' | 'BLOCKED' | 'QUEUED' | 'ESCALATED';
  reason:       string;
  userApproved: boolean;
  reversible:   boolean;
  userId?:      string;
};

const log: DecisionEntry[] = [];

export const logDecision = (
  entry: Omit<DecisionEntry, 'id' | 'timestamp'>
): void => {
  log.push({
    id:        crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    ...entry,
  });
};

export const getDecisionLog = (
  userId: string,
  days:   number
): DecisionEntry[] => {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  return log.filter(e =>
    e.userId === userId &&
    new Date(e.timestamp) >= cutoff
  );
};

export const getUserFacingLog = () =>
  log.map(entry => ({
    time:   entry.timestamp,
    action: entry.eventType,
    status: entry.decision,
    reason: entry.reason,
    byUser: entry.userApproved,
  }));

export const clearLog = (): void => {
  log.length = 0;
};