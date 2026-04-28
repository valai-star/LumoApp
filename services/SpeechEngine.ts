// services/SpeechEngine.ts

import * as Speech from 'expo-speech';

type VolumeMode = 'LOUD' | 'NORMAL' | 'WHISPER' | 'SILENT';

type SpeechConfig = {
  volume:   number;  // 0.0 to 1.0
  rate:     number;  // 0.5 to 2.0
  mode:     VolumeMode;
};

// Gemini provides noise floor signal
// EnvironmentMonitor interprets it
// SpeechEngine applies it
export const getSpeechConfig = (
  noiseFloor: number
): SpeechConfig => {

  if (noiseFloor > 0.8) return {
    volume: 1.0, rate: 1.0, mode: 'LOUD'
  };

  if (noiseFloor > 0.4) return {
    volume: 0.7, rate: 0.9, mode: 'NORMAL'
  };

  if (noiseFloor > 0.1) return {
    volume: 0.4, rate: 0.85, mode: 'WHISPER'
  };

  return {
    volume: 0.0, rate: 1.0, mode: 'SILENT'
  };
};

export const speak = async (
  text:    string,
  config:  SpeechConfig
): Promise<void> => {
  if (config.mode === 'SILENT') return;

  await Speech.speak(text, {
    volume: config.volume,
    rate:   config.rate,
    onDone: () => {
      // Notify Orchestrator speech complete
    },
  });
};

export const stop = (): void => {
  Speech.stop();
};