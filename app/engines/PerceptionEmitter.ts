// /services/PerceptionEmitter.ts
import * as Location from "expo-location";
import { getUserId } from "../../store/useLumoStore";

export type SignalType =
  | "GPS"
  | "AUDIO_ANOMALY"
  | "MOTION"
  | "BATTERY"
  | "NETWORK";

interface SignalPacket {
  signalType: SignalType;
  timestamp: string;
  userId: string;
  confidence: number;
  payload?: any;
}

// -----------------------------
// CONFIDENCE CALCULATORS
// -----------------------------

// GPS: Higher accuracy → Higher confidence
function calculateGPSConfidence(accuracy: number | null | undefined): number {
  if (!accuracy) return 0.2;

  // accuracy in meters → invert it
  // < 10m = 0.95 confidence
  // 10–30m = 0.7
  // 30–60m = 0.4
  // > 60m = 0.2
  if (accuracy < 10) return 0.95;
  if (accuracy < 30) return 0.7;
  if (accuracy < 60) return 0.4;
  return 0.2;
}

// AUDIO: Longer anomaly duration → Higher confidence
function calculateAudioConfidence(durationMs: number): number {
  if (durationMs < 200) return 0.2;     // tiny pop
  if (durationMs < 800) return 0.5;     // short spike
  if (durationMs < 2000) return 0.75;   // strong anomaly
  return 0.95;                           // scream-level
}

// -----------------------------
// EMITTER HELPERS
// -----------------------------

function basePacket(signalType: SignalType): Omit<SignalPacket, "confidence"> {
  return {
    signalType,
    timestamp: new Date().toISOString(),
    userId: getUserId(),
  };
}

// -----------------------------
// SIGNAL EMITTERS
// -----------------------------

export async function emitGPS(location: Location.LocationObject): Promise<SignalPacket> {
  const accuracy = location?.coords?.accuracy ?? null;

  return {
    ...basePacket("GPS"),
    confidence: calculateGPSConfidence(accuracy),
    payload: {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      accuracy,
    },
  };
}

export function emitAudioAnomaly(durationMs: number): SignalPacket {
  return {
    ...basePacket("AUDIO_ANOMALY"),
    confidence: calculateAudioConfidence(durationMs),
    payload: {
      durationMs,
    },
  };
}

// Example: motion, battery, network can be added later
