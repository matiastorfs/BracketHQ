import React from "react";
import { Keyboard, KeyboardAvoidingView, Pressable, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from "react-native";
import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../stylingcolors";

const RegisterScreen = () => {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <KeyboardAvoidingView style={styles.container}>
      <Text style={styles.title}>BracketHQ</Text>

      <View style={styles.card}>
        <Text style={styles.heading}>Account aanmaken</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>E-mailadres</Text>
          <TextInput
            style={styles.input}
            placeholder="naam@voorbeeld.be"
            placeholderTextColor="#5C7A80"
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Wachtwoord</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor="#5C7A80"
            secureTextEntry
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Bevestig wachtwoord</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor="#5C7A80"
            secureTextEntry
          />
        </View>

        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Registreren</Text>
        </Pressable>

        <Link href="/login" asChild>
          <Pressable style={styles.linkButton}>
            <Text style={styles.linkText}>
              Heb je al een account?
              <Text style={styles.linkHighlight}> Log in</Text>
            </Text>
          </Pressable>
        </Link>
      </View>
    </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: "center",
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
    gap: 14,
  },
  heading: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "600",
  },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: "#193A42",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: colors.text,
    fontSize: 15,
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
  linkButton: {
    alignItems: "center",
    paddingVertical: 6,
  },
  linkText: {
    color: "#9DB5BA",
    fontSize: 14,
  },
  linkHighlight: {
    color: colors.accent,
    fontWeight: "700",
  },
});

export default RegisterScreen;