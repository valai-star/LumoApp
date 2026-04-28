export const ChannelRouter = {

  route(state: string) {
    switch (state) {
      case "driving":
        return "voice_only";

      case "sleep":
        return "silent";

      case "busy":
        return "minimal";

      default:
        return "full_ui";
    }
  },

  formatForChannel(message: string, channel: string) {
    if (channel === "voice_only") {
      return message; // keep short, no extras
    }

    if (channel === "minimal") {
      return message.split(".")[0]; // shorten
    }

    return message;
  }
};