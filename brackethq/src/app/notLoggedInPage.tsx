import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Constants from "expo-constants";
import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../stylingcolors";

const NotLoggedIn = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>BracketHQ</Text>

      <View style={styles.card}>
        <Text style={styles.heading}>Inloggen vereist</Text>
        <Text style={styles.text}>Log in om deze pagina te bekijken.</Text>

        <Link href="/login" asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Inloggen</Text>
          </Pressable>
        </Link>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Constants.statusBarHeight + 16,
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
  card: {
    backgroundColor: "#081E24",
    borderWidth: 1,
    borderColor: "#193A42",
    borderRadius: 12,
    padding: 20,
    gap: 12,
  },
  heading: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },
  text: {
    color: "#9DB5BA",
    fontSize: 14,
    textAlign: "center",
  },
  button: {
    backgroundColor: colors.accent,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 4,
  },
  buttonText: {
    color: "#081E24",
    fontSize: 16,
    fontWeight: "700",
  },
});

export default NotLoggedIn;