# Lumo Zustand Stores

The `app/store/` directory contains all global UI state for the React Native app.

These stores are UI‑only and do NOT contain system logic.

---

## Stores

### useEventStore.ts
Tracks current event, approval state, and UI flow.

### useAvatarStore.ts
Controls avatar expression, emotion, and animation state.

### useLumoStore.ts
Global app state (mode, presence, theme).

### usePermissionsStore.ts
Tracks device permissions (mic, location, notifications).

### useSafetyStore.ts
UI‑side safety indicators (speed, driving mode).

### useContextStore.ts
UI‑side context (location, activity, environment).

---

## What Does NOT Belong Here

- System context
- Safety enforcement
- Priority logic
- Trust tiers
- Emergency routing

Those belong in `/system`.

