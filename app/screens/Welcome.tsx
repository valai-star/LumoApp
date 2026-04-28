import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Welcome() {
  return (
    <View style={styles.container}>

      {/* Full Hero Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
        />
      </View>

      {/* Title */}
      <Text style={styles.title}>Welcome to Lumo</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Let’s create your personal assistant — safely and your way.
      </Text>

      {/* Begin Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/screens/RobotIntro")}
      >
        <Text style={styles.buttonText}>Begin</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0A",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: 24,
  },

  logoContainer: {
    width: "100%",
    height: "45%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40,
  },

  logo: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "white",
    marginTop: 20,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#CCCCCC",
    textAlign: "center",
    marginTop: 10,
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
