// system/context/RelationshipState.ts

import { getTrustProfile, initializeTrustProfile } from '../contract/TrustEngine';

// Called once per day by SessionManager
export const incrementActiveDay = (
  userId: string
): void => {
  const profile = getTrustProfile(userId);

  const updatedProfile = {
    ...profile,
    daysActive:  profile.daysActive + 1,
    lastUpdated: new Date().toISOString(),
  };

  // Save updated profile
  trustProfiles.set(userId, updatedProfile);

  console.log(
    `[RelationshipState] Day ${updatedProfile.daysActive}
     Phase ${updatedProfile.phase}`
  );
};

// Called on first app open
export const initializeRelationship = (
  userId: string
): void => {
  initializeTrustProfile(userId);
  console.log(
    `[RelationshipState] New user initialized
     → Phase 1 AWARENESS`
  );
};