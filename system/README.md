# Lumo System Layer (Backend Brain)

The `system/` directory contains the core deterministic logic that powers the Lumo OS.
This layer is **non‑AI**, rule‑driven, and responsible for enforcing all safety,
priority, routing, and decision‑making constraints.

No UI code, no React Native code, and no AI model logic belongs here.

---

## 🔥 Core Principles

1. **Deterministic**
   - No randomness, no AI inference.
   - All decisions must be explainable and reproducible.

2. **Suggestion‑Based**
   - Lumo never auto‑executes actions.
   - All actions must pass through:
     - ConsentGate
     - SafetyGate
     - Orchestrator

3. **No Circular Dependencies**
   - Orchestrator ←→ ContextEngine ←→ StateMachine must remain independent.

4. **Safety First**
   - EmergencyRouter cannot bypass SafetyGate.
   - TrustEngine cannot override ConsentGate.

5. **Output Filtering**
   - All GPT output must pass through OutputFilter before reaching Orchestrator.

---

## 📁 Folder Contents

### **Orchestrator.ts**
The central router. Enforces:
- priority
- safety
- consent
- routing
- suppression/delay/show decisions

### **ContextEngine.ts**
Source of truth for:
- user context
- environment context
- driving state
- device state

### **StateMachine.ts**
Deterministic state transitions for:
- user state
- driving state
- interaction state

### **PriorityEngine.ts**
Defines event priority levels and conflict resolution.

### **EventQueue.ts**
FIFO queue for incoming events from:
- Claude
- GPT
- Gemini
- UI

### **SuggestionScheduler.ts**
Limits active suggestions to 1–2.
Suppresses repeated ignored suggestions.

### **ConsentGate.ts**
Ensures user approval is required before any action.

### **SafetyGate.ts**
Validates:
- driving safety
- emergency conditions
- device state

### **EmergencyRouter.ts**
Handles emergency signals with multi‑signal confirmation.

### **TrustEngine.ts**
Manages Tier 0–3 autonomy per category.
Never allows silent execution.

### **MemoryRouter.ts**
Stores approved events into long‑term memory.

### **OutputFilter.ts**
Enforces Behavior Language System.
Normalizes GPT output.

### **ChannelRouter.ts**
Determines where suggestions appear:
- UI
- voice
- notifications

### **SimulationEngine.ts**
Prevents real emergency actions in development mode.

### **DecisionLog.ts**
Logs every Orchestrator decision with:
- event
- reason
- state
- decision
- timestamp
- source
- confidence

---

## 🚫 What Does NOT Belong Here

- React Native code
- UI components
- Zustand stores
- Copilot execution logic
- GPT message shaping
- Sensor emitters
- Driving detectors
- Voice interfaces

---

## 🧠 Ownership

- **Claude** → architecture, rules, safety, state machines  
- **You (SAGE)** → system design, integration, enforcement  
- **GPT** → language shaping (after OutputFilter)  
- **Copilot** → UI implementation, stores, components  

---

