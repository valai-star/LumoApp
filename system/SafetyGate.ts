// system/SafetyGate.ts
// Claude's domain — Safety validation

const BLOCKED_ACTIONS = [
  'transfer_money_auto',
  'contact_emergency_auto',
  'share_location_auto',
  'record_audio_auto',
  'access_camera_auto',
  'send_message_auto',
];

const BIOMETRIC_REQUIRED = [
  'transfer_over_100',
  'delete_memory',
  'share_health_data',
  'emergency_escalate',
];

export const safetyCheck = (event: any): boolean => {
  // Block all autonomous actions
  if (BLOCKED_ACTIONS.includes(event.payload?.action)) {
    logSafetyBlock(event, 'AUTONOMOUS_ACTION_BLOCKED');
    return false;
  }

  // Block if no user consent
  if (!event.userConsent) {
    logSafetyBlock(event, 'NO_USER_CONSENT');
    return false;
  }

  // Block financial over $100 without biometric
  if (
    event.payload?.amount > 100 &&
    !event.payload?.biometricConfirmed
  ) {
    logSafetyBlock(event, 'BIOMETRIC_REQUIRED');
    return false;
  }

  // Block contact outside Trusted Circle
  if (
    event.type === 'contact' &&
    !event.payload?.isTrustedCircle
  ) {
    logSafetyBlock(event, 'NOT_TRUSTED_CIRCLE');
    return false;
  }

  return true;
};

const logSafetyBlock = (event: any, reason: string): void => {
  console.log(`[SafetyGate] BLOCKED: ${reason}`, event);
};