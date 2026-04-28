// system/event/EventBus.ts
import { EventEmitter } from 'eventemitter3';

/* * Lumo Event Bus
 * Pure deterministic signal routing to ensure 
 * sub-100ms latency between Gemini and the Orchestrator.
 */

const eventBus = new EventEmitter();

export const EventBus = {
  // Gemini uses this to emit raw sensor signals
  emitSignal: (signalType: string, payload: any) => {
    eventBus.emit('LUMO_SIGNAL', {
      signalId: crypto.randomUUID(),
      signalType,
      payload,
      timestamp: new Date().toISOString(),
    });
  },

  // Orchestrator uses this to listen
  subscribeToSignals: (callback: (signal: any) => void) => {
    eventBus.on('LUMO_SIGNAL', callback);
    return () => eventBus.off('LUMO_SIGNAL', callback);
  },

  // Global system events (Emergency/Phase Changes)
  emitSystemEvent: (eventName: string, data: any) => {
    eventBus.emit(eventName, data);
  }
};