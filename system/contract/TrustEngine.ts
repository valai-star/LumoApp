// system/contract/TrustEngine.ts

import { RelationshipState } from
  '../context/RelationshipState';

export enum RelationshipPhase {
  AWARENESS   = 1,  // 0-2 weeks — default
  ADAPTATION  = 2,  // 2-4 weeks
  TRUSTED     = 3,  // 1 month+
}

type TrustProfile = {
  userId:           string;
  phase:            RelationshipPhase;
  daysActive:       number;
  consistencyScore: number;  // 0.0 to 1.0
  acceptanceRate:   number;  // 0.0 to 1.0
  lastUpdated:      string;
};

// 🔒 DEFAULT STATE — Every new user starts here
const DEFAULT_TRUST_PROFILE: Omit
  TrustProfile, 'userId'
> = {
  phase:            RelationshipPhase.AWARENESS,
  daysActive:       0,
  consistencyScore: 0.0,
  acceptanceRate:   0.0,
  lastUpdated:      new Date().toISOString(),
};

const trustProfiles: Map<string, TrustProfile> =
  new Map();

// Initialize new user — always Phase 1
export const initializeTrustProfile = (
  userId: string
): TrustProfile => {
  const profile = {
    userId,
    ...DEFAULT_TRUST_PROFILE,
  };
  trustProfiles.set(userId, profile);
  return profile;
};

export const getTrustProfile = (
  userId: string
): TrustProfile => {
  // Always returns AWARENESS if unknown user
  return trustProfiles.get(userId) ?? {
    userId,
    ...DEFAULT_TRUST_PROFILE,
  };
};

export const updateTrustScore = (
  userId:   string,
  patterns: any[]
): void => {
  const profile = getTrustProfile(userId);

  // Calculate new scores
  const acceptanceRate = patterns.length > 0
    ? patterns.filter(p => p.accepted).length
      / patterns.length
    : 0;

  const consistencyScore =
    calculateConsistency(patterns);

  // Update profile
  trustProfiles.set(userId, {
    ...profile,
    acceptanceRate,
    consistencyScore,
    lastUpdated: new Date().toISOString(),
  });

  // Check phase advancement
  evaluatePhaseAdvancement(userId);
};

// Phase advancement — never skips phases
const evaluatePhaseAdvancement = (
  userId: string
): void => {
  const profile = getTrustProfile(userId);
  const { daysActive, acceptanceRate,
          consistencyScore } = profile;

  // Phase 1 → Phase 2
  // Requires 14 days minimum
  if (
    profile.phase === RelationshipPhase.AWARENESS &&
    daysActive >= 14 &&
    acceptanceRate >= 0.4 &&
    consistencyScore >= 0.5
  ) {
    advancePhase(userId, RelationshipPhase.ADAPTATION);
    return;
  }

  // Phase 2 → Phase 3
  // Requires 30 days minimum
  if (
    profile.phase === RelationshipPhase.ADAPTATION &&
    daysActive >= 30 &&
    acceptanceRate >= 0.65 &&
    consistencyScore >= 0.75
  ) {
    advancePhase(userId, RelationshipPhase.TRUSTED);
  }
};

const advancePhase = (
  userId: string,
  phase:  RelationshipPhase
): void => {
  const profile = getTrustProfile(userId);
  trustProfiles.set(userId, { ...profile, phase });

  // Log phase advancement
  console.log(
    `[TrustEngine] User ${userId} →
     Phase ${phase}`
  );
};

const calculateConsistency = (
  patterns: any[]
): number => {
  if (patterns.length < 3) return 0;
  const stable = patterns.filter(
    p => p.deviationScore < 0.3
  ).length;
  return stable / patterns.length;
};