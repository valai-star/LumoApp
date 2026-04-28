import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";
import { AvatarSizeState } from "../app/constants/AvatarLayout";

type SpeechState =
  | 'IDLE'
  | 'SPEAKING'
  | 'LISTENING'
  | 'PONDERING'
  | 'INTERRUPTED'
  | 'RESPONDING';

type AvatarExpression =
  | 'NEUTRAL'
  | 'HAPPY'
  | 'CONCERNED'
  | 'THINKING'
  | 'LISTENING'
  | 'SURPRISED'
  | 'CELEBRATORY'
  | 'EMPATHETIC'
  | 'FOCUSED';

interface AvatarState {
  // Copilot — size + basic state
  sizeState:   AvatarSizeState;
  isSpeaking:  boolean;
  setSizeState: (state: AvatarSizeState) => void;
  setSpeaking:  (speaking: boolean) => void;

  // Claude — speech + expression system
  speechState: SpeechState;
  expression:  AvatarExpression;
  isListening: boolean;
  isPondering: boolean;
  setSpeechState: (state: SpeechState) => void;
  setExpression:  (expr: AvatarExpression) => void;
}

export const useAvatarStore = create<AvatarState>(
  (set) => ({
    // Copilot defaults
    sizeState:  'PRIMARY',
    isSpeaking: false,

    setSizeState: (sizeState) => set({ sizeState }),

    setSpeaking: (isSpeaking) => set({ isSpeaking }),

    // Claude defaults
    speechState: 'IDLE',
    expression:  'NEUTRAL',
    isListening: false,
    isPondering: false,

    setSpeechState: (state) =>
      set({
        speechState: state,
        isSpeaking:  state === 'SPEAKING',
        isListening: state === 'LISTENING',
        isPondering: state === 'PONDERING',
        expression:
          state === 'PONDERING'   ? 'THINKING'  :
          state === 'LISTENING'   ? 'LISTENING' :
          state === 'SPEAKING'    ? 'FOCUSED'   :
          state === 'INTERRUPTED' ? 'NEUTRAL'   :
          'NEUTRAL',
      }),

    setExpression: (expression) =>
      set({ expression }),
  })
);

// Selector hook — prevents unnecessary re-renders
export const useAvatarState = () =>
  useAvatarStore(
    useShallow((s) => ({
      sizeState:   s.sizeState,
      expression:  s.expression,
      isSpeaking:  s.isSpeaking,
      isListening: s.isListening,
      isPondering: s.isPondering,
    }))
  );