import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function RobotIntro() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meet Your Guide</Text>

      <Text style={styles.subtitle}>
        Before you customize your assistant, I’ll walk you through a few quick steps.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/screens/RoleSelection")}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0A",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "white",
    marginBottom: 20,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#CCCCCC",
    textAlign: "center",
    marginBottom: 40,
    paddingHorizontal: 20,
  },

  button: {
    backgroundColor: "#4A90E2",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});
