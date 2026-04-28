
export const storage = new MMKV();

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const storage = new MMKVStorage.MMKV();

export const useLumoStore = create(
  persist(
    (set, get) => ({
      activeEvent: null,
      queue: [],
      mode: "IDLE", // IDLE | ACTIVE | EMERGENCY | GATEKEEPER

      processEvent: (incoming) => {
        const { queue, activeEvent } = get();

        // Emergency overrides everything
        if (incoming.priority === 1) {
          set({
            activeEvent: incoming,
            mode: "EMERGENCY",
          });
          return;
        }

        // If nothing active, activate immediately
        if (!activeEvent) {
          set({
            activeEvent: incoming,
            mode: "ACTIVE",
          });
          return;
        }

        // Otherwise queue it
        set({
          queue: [...queue, incoming],
        });
      },

      clearActiveEvent: () => {
        const { queue } = get();
        const next = queue.length > 0 ? queue[0] : null;

        set({
          activeEvent: next,
          queue: next ? queue.slice(1) : [],
          mode: next ? "ACTIVE" : "IDLE",
        });
      },
    }),
    {
      name: "lumo-event-store",
      storage: createJSONStorage(() => storage),
      partialize: (state) => ({
        queue: state.queue,
      }),
    }
  )
);
