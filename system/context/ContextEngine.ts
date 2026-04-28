// system/context/ContextEngine.ts

export type UserContext = {
  timeBlock:   'MORNING' | 'MIDDAY' | 'EVENING' | 'NIGHT';
  userState:   'IDLE' | 'BUSY' | 'IN_MOTION' | 'SLEEPING';
  mode:        'NORMAL' | 'GATEKEEPER' | 'HANDS_FREE' | 'SILENT';
  location:    'HOME' | 'WORK' | 'TRANSIT' | 'UNKNOWN';
  speedMPH:    number;
  isConnected: boolean;
  // Gemini's additions for Phase 1 Awareness
  phase:       'AWARENESS' | 'ADAPTATION' | 'TRUSTED';
  isRoutine:   boolean;
  confidence:  number;
};

export const buildContext = (signals: any[]): UserContext => {
  const hour     = new Date().getHours();
  // Find the primary GPS signal
  const gpsSignal = signals.find(s => s.signalType === 'GPS_CHANGE');
  const speedMPH  = gpsSignal?.payload?.speedMPH ?? 0;

  return {
    timeBlock:   getTimeBlock(hour),
    userState:   getUserState(speedMPH, hour),
    mode:        getMode(speedMPH, signals),
    location:    getLocation(signals),
    speedMPH,
    isConnected: signals.some(s => s.signalType === 'WIFI_CONNECTED'),
    
    // Perception Layer Metadata
    phase:       'AWARENESS', // Locked for Phase 1
    isRoutine:   gpsSignal?.isRoutine ?? false,
    confidence:  gpsSignal?.confidence ?? 0.85,
  };
};

const getTimeBlock = (hour: number) => {
  if (hour >= 6  && hour < 12) return 'MORNING';
  if (hour >= 12 && hour < 17) return 'MIDDAY';
  if (hour >= 17 && hour < 21) return 'EVENING';
  return 'NIGHT';
};

const getUserState = (speedMPH: number, hour: number) => {
  if (speedMPH > 10) return 'IN_MOTION';
  if (hour >= 23 || hour < 6) return 'SLEEPING';
  return 'IDLE';
};

const getMode = (speedMPH: number, signals: any[]) => {
  // Check if we should be in SILENT/GATEKEEPER based on Noise Floor
  const noise = signals.find(s => s.signalType === 'NOISE_FLOOR');
  if (noise?.payload?.environment === 'SILENT') return 'SILENT';
  
  // Driving trigger
  if (speedMPH > 10) return 'HANDS_FREE';
  
  return 'NORMAL';
};

const getLocation = (signals: any[]) => {
  const gps = signals.find(s => s.signalType === 'GPS_CHANGE');
  if (!gps) return 'UNKNOWN';
  // Check against learned locations in the payload
  return gps.payload?.locationType ?? 'UNKNOWN';
};