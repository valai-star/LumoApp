// store/useEventStore.ts
import { create } from "zustand";

export type EventStatus =
  | "IDLE"
  | "PENDING_CLAUDE_VALIDATION"
  | "REJECTED_BY_CLAUDE"
  | "GPT_APPROVAL_PENDING"
  | "AWAITING_USER_RESPONSE"
  | "READY_FOR_EXECUTION"
  | "EXECUTING"
  | "COMPLETED"
  | "ERROR";

export interface LumoEvent {
  id: string;
  type: string;
  payload?: any;
  status: EventStatus;
  requiresApproval?: boolean;
  userApproved?: boolean;
  result?: any;
  error?: string;
}

interface EventStore {
  currentEvent: LumoEvent | null;
  setCurrentEvent: (event: LumoEvent | null) => void;
  addEvent: (event: LumoEvent) => void;
  updateEventStatus: (status: EventStatus) => void;
  setUserApproved: (approved: boolean) => void;
  setResult: (result: any) => void;
  setError: (error: string) => void;
}

export const useEventStore = create<EventStore>((set, get) => ({
  currentEvent: null,

  setCurrentEvent: (event) => set({ currentEvent: event }),

  addEvent: (event) =>
    set(() => ({
      currentEvent: event,
    })),

  updateEventStatus: (status) =>
    set((state) =>
      state.currentEvent
        ? { currentEvent: { ...state.currentEvent, status } }
        : state
    ),

  setUserApproved: (approved) =>
    set((state) =>
      state.currentEvent
        ? {
            currentEvent: {
              ...state.currentEvent,
              userApproved: approved,
            },
          }
        : state
    ),

  setResult: (result) =>
    set((state) =>
      state.currentEvent
        ? { currentEvent: { ...state.currentEvent, result } }
        : state
    ),

  setError: (error) =>
    set((state) =>
      state.currentEvent
        ? { currentEvent: { ...state.currentEvent, error, status: "ERROR" } }
        : state
    ),
}));
