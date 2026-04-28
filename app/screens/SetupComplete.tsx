import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

import { ObservabilityHub } from "../../observability/ObservabilityHub";
import { useRelationshipStore } from "../../store/useRelationshipStore";
import { RelationshipState } from "../../system/context/RelationshipState";
import { BehaviorLearningModule } from "../../system/learning/BehaviorLearningModule";

export default function SetupComplete() {
  const router = useRouter();

  useEffect(() => {
    async function initializeLumo() {
      // 1. Log onboarding completion
      ObservabilityHub.log("onboarding_complete", {
        timestamp: Date.now(),
      });

      // 2. Initialize relationship phase (Phase 1: Awareness Mode)
      RelationshipState.setPhase(1);
      useRelationshipStore.getState().initialize();

      // 3. Start the learning cycle silently
      // (runs in background, no UI indication)
      BehaviorLearningModule.runLearningCycle("default_user");

      // 4. Navigate to main assistant screen
      // (LumoCallScreen is the "home" of the assistant)
      setTimeout(() => {
        router.replace("/LumoCallScreen");
      }, 800);
    }

    initializeLumo();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>All Set!</Text>
      <Text style={styles.subtitle}>
        Your assistant is ready to help.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  title: {
    color: "white",
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 12,
  },
  subtitle: {
    color: "#CCCCCC",
    fontSize: 18,
    textAlign: "center",
  },
});
