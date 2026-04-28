import React from "react";
import { StyleSheet, View } from "react-native";
import Avatar from "./Avatar";

export default function LumoCallScreen({ children }: { children?: React.ReactNode }) {
  return (
    <View style={styles.container}>
      <View style={styles.avatarWrapper}>
        <Avatar />
      </View>

      <View style={styles.contentWrapper}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarWrapper: {
    flex: 3,
    justifyContent: "center",
    alignItems: "center",
  },
  contentWrapper: {
    flex: 2,
    width: "100%",
    paddingHorizontal: 20,
  },
});
