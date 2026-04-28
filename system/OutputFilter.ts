export const OutputFilter = {

  sanitize(message: string): string {
    // Remove robotic phrases
    const blocked = [
      "I will",
      "processing",
      "executing",
      "request completed",
      "successfully"
    ];

    let clean = message;

    blocked.forEach(word => {
      clean = clean.replace(new RegExp(word, "gi"), "");
    });

    return clean.trim();
  },

  enforceSuggestion(message: string): string {
    if (!message.toLowerCase().includes("want")) {
      return message + " Want me to?";
    }
    return message;
  }
};