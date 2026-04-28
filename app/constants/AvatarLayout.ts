// AvatarLayout.ts
// Global avatar sizing + layout states for Lumo FaceTime UI

import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

// ------------------------------------------------------------
// 1. Avatar Size States
// ------------------------------------------------------------

export type AvatarSizeState =
  | "FULLSCREEN"
  | "PRIMARY"
  | "COMPACT"
  | "MINIMIZED"
  | "HIDDEN";

// ------------------------------------------------------------
// 2. Avatar Size Configuration
// ------------------------------------------------------------

export const AVATAR_SIZE_CONFIG = {
  FULLSCREEN: {
    width,
    height,
    scale: 1,
  },

  PRIMARY: {
    width: width * 0.6,     // 60% of screen width
    height: height * 0.35,  // proportional height
    scale: 0.9,
  },

  COMPACT: {
    width: width * 0.35,
    height: height * 0.2,
    scale: 0.7,
  },

  MINIMIZED: {
    width: width * 0.2,
    height: height * 0.12,
    scale: 0.5,
  },

  HIDDEN: {
    width: 0,
    height: 0,
    scale: 0,
  },
};

// ------------------------------------------------------------
// 3. Helper: Get size by state
// ------------------------------------------------------------

export function getAvatarSize(state: AvatarSizeState) {
  return AVATAR_SIZE_CONFIG[state];
}
