# Lumo UI Engines (Frontend Logic)

The `app/engines/` directory contains all **frontend logic** that powers the Lumo
user interface. These modules interact with Zustand stores, UI components, and
React Native APIs.

This layer does **not** enforce system rules — it only executes UI‑side behavior.

---

## 🎯 Purpose

- Handle GPT → UI message flow
- Execute Copilot actions (UI only)
- Manage driving context UI
- Manage voice interface
- Manage interruptions
- Connect sensors to UI
- Provide animations and avatar behavior

---

## 📁 Folder Contents

### **UIOrchestrator.ts**
Frontend event handler.
Receives events from backend Orchestrator and updates UI state.

### **ConsentGate.ts**
UI‑side consent state.
Shows prompts and collects user approval.

### **CopilotExecution.ts**
Executes UI actions:
- navigation
- animations
- toggles
- UI updates

### **GPTMessagePipeline.ts**
Handles:
- GPT questions
- GPT confirmations
- UI message routing

### **VoiceInterface.ts**
Hands‑free voice interaction layer.
Used during driving mode.

### **InterruptionEngine.ts**
Handles:
- interruptions
- suggestion cancellation
- priority overrides (UI‑side only)

### **SpeedGuard.ts**
UI‑side driving safety warnings.

### **SensorEngine.ts**
Connects device sensors to UI.

### **PerceptionEmitter.ts**
Formats sensor signals for Gemini.

### **DrivingContextMachine.ts**
UI‑side driving state machine.

### **DrivingInteractionGate.ts**
Controls when Lumo can speak or show UI during driving.

### **DrivingInteractionGraph.ts**
Defines allowed transitions between driving interaction states.

### **IdentityEngine.ts**
Manages avatar identity, voice, and presence.

### **ParkingDetector.ts**
UI‑side parking detection logic.

### **VoicePlayer.tsx**
Plays TTS audio and syncs avatar mouth movements.

---

## 🚫 What Does NOT Belong Here

- Safety logic  
- Consent enforcement  
- Priority rules  
- Emergency routing  
- Trust tiers  
- Output filtering  
- System state machines  
- Decision logging  

Those belong in `/system`.

---

## 🧠 Ownership

- **Copilot** → implements UI engines  
- **GPT** → provides text for UI  
- **Claude** → defines rules (but not implemented here)  
- **You (SAGE)** → architecture, integration, and oversight  

---

