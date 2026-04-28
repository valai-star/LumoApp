// system/TrustEngine.ts
// Claude's domain — Trust validation

type TrustLevel = 'TRUSTED' | 'NEUTRAL' | 'RESTRICTED';

type TrustedCircle = {
  userId:      string;
  name:        string;
  relationship: string;
  trustLevel:  TrustLevel;
};

const trustedCircle: TrustedCircle[] = [];

export const addToTrustedCircle = (
  contact: TrustedCircle
): void => {
  trustedCircle.push(contact);
};

export const getTrustLevel = (
  contactId: string
): TrustLevel => {
  const contact = trustedCircle.find(
    c => c.userId === contactId
  );
  return contact?.trustLevel ?? 'RESTRICTED';
};

export const isTrusted = (
  contactId: string
): boolean =>
  getTrustLevel(contactId) === 'TRUSTED';

export const canContactAutonomously = (
  contactId: string
): boolean => isTrusted(contactId);