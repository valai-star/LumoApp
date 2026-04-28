export const IdentityEngine = {
  defaultTone: "calm",
  personality: {
    warmth: 0.8,
    humor: 0.3,
    formality: 0.4,
    proactiveness: 0.6,
  },

  getGreeting(name?: string) {
    if (!name) return "Hey, I’m here.";
    return `Hey ${name}, I’m here.`;
  },

  intro(name: string, role: string) {
    return `Hi, I’m ${name}. I’ll be helping you out from here. I can handle things like ${role}. What would you like help with first?`;
  }
};