import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "./stylingcolors";

const Index = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>BracketHQ</Text>
      <Text style={styles.subtitle}>Mijn Actieve Toernooien</Text>
      <View />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
    paddingHorizontal: 20,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 34,
    fontWeight: "700",
    color: colors.accent,
    textAlign: "center",
    marginBottom: 24,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "500",
    color: colors.text,
  },
});

export default Index;