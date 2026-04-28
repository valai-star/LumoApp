import { router } from "expo-router";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { setPersonality } from "../../services/UIRouter";

export default function PersonalityCreation() {
  const [selected, setSelected] = useState<string | null>(null);

  const options = [
    { id: "warm", label: "Warm & Supportive" },
    { id: "neutral", label: "Balanced & Calm" },
    { id: "direct", label: "Straightforward & Efficient" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Lumo’s Personality</Text>

      <Text style={styles.subtitle}>
        Pick the tone that feels right for you.
      </Text>

      {options.map((opt) => (
        <TouchableOpacity
          key={opt.id}
          style={[
            styles.option,
            selected === opt.id && styles.optionSelected,
          ]}
          onPress={() => setSelected(opt.id)}
        >
          <Text
            style={[
              styles.optionText,
              selected === opt.id && styles.optionTextSelected,
            ]}
          >
            {opt.label}
          </Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={[
          styles.button,
          !selected && { opacity: 0.4 },
        ]}
        disabled={!selected}
        onPress={() => {
          setPersonality(selected);
          router.push("/screens/GettingToKnowYou");
        }}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}
