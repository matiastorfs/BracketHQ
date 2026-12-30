import { useContext, useState } from "react";
import {  Keyboard, KeyboardAvoidingView, Pressable, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View  } from "react-native";
import { Link, router } from "expo-router";
import { colors } from "../../../stylingcolors";
import { AuthContext } from "../../../context/AuthContext";

const RegisterScreen = () => {
  const { signUp } = useContext(AuthContext);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSignUp = async () => {
    console.log("klik", email);
    setError(null);

    if (!email.trim() || !password) {
      setError("Vul je gebruikersnaam, emailadres en wachtwoord in.");
      return;
    }

    if (password !== confirmPassword) {
      setError("De wachtwoorden zijn niet hetzelfde");
      return;
    }

    setLoading(true);
    const melding = await signUp(email, password, username);
    setError(melding);

    if (!melding) {
      router.replace("/");
    }
    setLoading(false);
  }

return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView style={styles.container}>
        <Text style={styles.title}>BracketHQ</Text>

        <View style={styles.card}>
          <Text style={styles.heading}>Account aanmaken</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Gebruikersnaam</Text>
            <TextInput
              style={styles.input}
              placeholder="bijv. GAMER_JONAS_93"
              placeholderTextColor="#5C7A80"
              autoCapitalize="none"
              autoCorrect={false}
              value={username}
              onChangeText={setUsername}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>E-mailadres</Text>
            <TextInput
              style={styles.input}
              placeholder="naam@voorbeeld.be"
              placeholderTextColor="#5C7A80"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Wachtwoord</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor="#5C7A80"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Bevestig wachtwoord</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor="#5C7A80"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
          </View>

          {
          error && <Text style={styles.error}>{error}</Text>
          }

          <Pressable
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={onSignUp}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Bezig..." : "Registreren"}
            </Text>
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
  error: {
    color: "#F87171",
    fontSize: 13,
    textAlign: "center",
  },
  button: {
    backgroundColor: colors.accent,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 4,
  },
  buttonDisabled: {
    opacity: 0.6,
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