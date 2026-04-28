import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SuggestionCard({ event, onApprove, onDismiss }) {
  if (!event) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Suggestion</Text>

      <Text style={styles.body}>
        {event.payload?.message || "Lumo has a suggestion for you."}
      </Text>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.dismiss} onPress={onDismiss}>
          <Text style={styles.dismissText}>Dismiss</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.approve} onPress={onApprove}>
          <Text style={styles.approveText}>Approve</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1A1A1A",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#333",
    marginHorizontal: 20,
    marginBottom: 20,
  },

  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
  },

  body: {
    color: "#CCCCCC",
    fontSize: 16,
    marginBottom: 20,
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  dismiss: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "#333",
    borderRadius: 10,
  },

  dismissText: {
    color: "#CCCCCC",
    fontSize: 16,
  },

  approve: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "#4A90E2",
    borderRadius: 10,
  },

  approveText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
