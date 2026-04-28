import React, { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

// 🧠 SYSTEM HOOKS (you already have these in architecture)
import { ResponseContextManager } from "../../system/context/ResponseContext";
// import { ContextEngine } from "../../system/context/ContextEngine";
// import { PreferenceModel } from "../../system/learning/PreferenceModel";

const discoveryQuestions = [
  "Walk me through a typical day for you.",
  "Do you prefer a strict schedule or a flexible one?",
  "When should I interrupt you for something important?",
  "Do you prefer calls, messages, or silent updates?",
  "What should I never miss for you?",
  "Who else do you usually coordinate with?",
  "Should I always ask before taking action?",
  "Are mornings or evenings more important for planning?",
];

export default function LumoCallScreen() {
  // 🧠 conversation state
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [complete, setComplete] = useState(false);

  const currentQuestion = discoveryQuestions[index];

  /**
   * =========================================================
   * 🧠 ANSWER HANDLER (CORE BRAIN ENTRY POINT)
   * =========================================================
   */
  const handleAnswer = () => {
    const answer = input.trim();
    if (!answer) return;

    const question = discoveryQuestions[index];

    const updatedAnswers = {
      ...answers,
      [question]: answer,
    };

    setAnswers(updatedAnswers);
    setInput("");

    // 🧠 1. FEED INTO CONTEXT ENGINE (HOOK POINT)
    // ContextEngine.ingest({
    //   type: "DISCOVERY_ANSWER",
    //   data: { question, answer },
    // });

    console.log("🧠 Context Ingest:", { question, answer });

    // 🧠 2. UPDATE RESPONSE CONTEXT (LIGHT SIGNAL)
    ResponseContextManager.update({
      intent: "onboarding_discovery",
    });

    // 🧠 3. MOVE FLOW FORWARD
    if (index < discoveryQuestions.length - 1) {
      setIndex(index + 1);
    } else {
      finishOnboarding(updatedAnswers);
    }
  };

  /**
   * =========================================================
   * 🧠 ONBOARDING COMPLETION (BLM ENTRY POINT)
   * =========================================================
   */
  const finishOnboarding = (finalAnswers: Record<string, string>) => {
    setComplete(true);

    console.log("🧠 Discovery Complete:", finalAnswers);

    // 🧠 4. FEED INTO PREFERENCE MODEL (BLM HOOK)
    // PreferenceModel.updateFromDiscovery(finalAnswers);

    // 🧠 5. INITIAL TRUST SIGNAL
    ResponseContextManager.update({
      intent: "onboarding_complete",
      proactivityLevel: 1,
    });
  };

  /**
   * =========================================================
   * 🧠 COMPLETION SCREEN
   * =========================================================
   */
  if (complete) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 24,
        }}
      >
        <Text style={{ fontSize: 22, fontWeight: "600", textAlign: "center" }}>
          Got it.
        </Text>

        <Text style={{ marginTop: 12, textAlign: "center", opacity: 0.7 }}>
          I’m starting to learn how you like things done.
        </Text>
      </View>
    );
  }

  /**
   * =========================================================
   * 🧠 MAIN CONVERSATIONAL LOOP UI
   * =========================================================
   */
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 20,
        gap: 20,
      }}
    >
      {/* Question */}
      <Text
        style={{
          fontSize: 20,
          fontWeight: "500",
        }}
      >
        {currentQuestion}
      </Text>

      {/* Input */}
      <TextInput
        value={input}
        onChangeText={setInput}
        placeholder="Type your answer..."
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 12,
          borderRadius: 12,
        }}
      />

      {/* Submit */}
      <Pressable
        onPress={handleAnswer}
        style={{
          backgroundColor: "#111",
          padding: 14,
          borderRadius: 12,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "500" }}>
          Continue
        </Text>
      </Pressable>

      {/* Progress */}
      <Text style={{ opacity: 0.5, textAlign: "center", marginTop: 10 }}>
        {index + 1} / {discoveryQuestions.length}
      </Text>
    </View>
  );
}