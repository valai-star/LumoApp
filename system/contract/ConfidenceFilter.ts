// system/contract/ConfidenceFilter.ts

export const ConfidenceFilter = {
  /**
   * Evaluates if a signal is strong enough for the Orchestrator.
   * Forces a "Safety First" approach for Phase 1.
   */
  isReliable: (signal: any): boolean => {
    const MIN_THRESHOLD = 0.75;
    const EMERGENCY_THRESHOLD = 0.90;

    // Special Case: Audio Anomalies (Distress) need higher certainty
    if (signal.signalType === 'AUDIO_ANOMALY') {
      return signal.confidence >= EMERGENCY_THRESHOLD;
    }

    // Standard signal check
    return signal.confidence >= MIN_THRESHOLD;
  },

  /**
   * Smooths out signals so Lumo doesn't "jump" between modes.
   */
  applySmoothing: (currentConfidence: number, previousConfidence: number) => {
    return (currentConfidence + previousConfidence) / 2;
  }
};