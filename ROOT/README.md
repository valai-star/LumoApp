# Lumo — Multi‑AI Assistant OS

Lumo is a deterministic, safety‑first, suggestion‑based assistant built on a
multi‑AI architecture:

- Claude → system logic, rules, safety, state machines
- GPT → dialogue shaping (after OutputFilter)
- Gemini → perception signals only
- Copilot → UI engines, components, stores
- SAGE → architect, integrator, final authority

The project is divided into two major layers:

1. **system/** — backend brain (deterministic, rule‑driven)
2. **app/** — frontend UI (React Native, Zustand, engines, components)

This separation is *non‑negotiable* and prevents accidental mixing of logic.

