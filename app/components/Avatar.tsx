import React from "react";
import { StyleSheet, View } from "react-native";
import { getAvatarSize } from "../constants/AvatarLayout";
import { useAvatarStore } from "../store/useAvatarStore";

export default function Avatar() {
  const sizeState = useAvatarStore((s) => s.sizeState);
  const expression = useAvatarStore((s) => s.expression);

  const size = getAvatarSize(sizeState);

  return (
    <View
      style={[
        styles.avatarContainer,
        {
          width: size.width,
          height: size.height,
          transform: [{ scale: size.scale }],
        },
      ]}
    >
      {/* Placeholder — Claude/Gemini will replace with Rive/Lottie */}
      <View style={styles.placeholderFace} />
    </View>
  );
}

const styles = StyleSheet.create({
  avatarContainer: {
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  placeholderFace: {
    width: "100%",
    height: "100%",
    backgroundColor: "#ccc",
    borderRadius: 20,
  },
});
