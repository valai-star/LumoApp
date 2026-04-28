import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function RoleSelection() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Lumo’s Role</Text>

      <Text style={styles.subtitle}>
        What kind of assistant do you want Lumo to be?
      </Text>

      <TouchableOpacity
        style={styles.option}
        onPress={() => router.push("/screens/PersonalityCreation")}
      >
        <Text style={styles.optionText}>Daily Companion</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.option}
        onPress={() => router.push("/screens/PersonalityCreation")}
      >
        <Text style={styles.optionText}>Productivity Partner</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.option}
        onPress={() => router.push("/screens/PersonalityCreation")}
      >
        <Text style={styles.optionText}>Wellness Guide</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.option}
        onPress={() => router.push("/screens/PersonalityCreation")}
      >
        <Text style={styles.optionText}>Creative Assistant</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0A",
    paddingHorizontal: 24,
    justifyContent: "center",
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "white",
    textAlign: "center",
    marginBottom: 20,
  },

  subtitle: {
    fontSize: 16,
    color: "#CCCCCC",
    textAlign: "center",
    marginBottom: 40,
  },

  option: {
    backgroundColor: "#1A1A1A",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#333",
  },

  optionText: {
    color: "white",
    fontSize: 18,
    fontWeight: "500",
    textAlign: "center",
  },
});
