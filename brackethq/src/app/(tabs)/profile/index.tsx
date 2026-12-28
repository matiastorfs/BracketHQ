import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Constants from "expo-constants";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../stylingcolors";
import NotLoggedIn from "../../notLoggedInPage";

const Profile = () => {
  // Tijdelijk ----------------------------
  const isLoggedIn = true;

  if (!isLoggedIn) {
    return <NotLoggedIn />;
  }
  // Tijdelijk ----------------------------

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.brand}>BracketHQ</Text>
      <Text style={styles.subtitle}>Mijn profiel</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatarBox}>
          <Ionicons name="person-outline" size={64} color={colors.accent} />
        </View>

        <Text style={styles.username}>GAMER_JONAS_93</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Ionicons name="people-outline" size={18} color={colors.accent} />
              <Text style={styles.statLabel}>Actief</Text>
            </View>
            <Text style={styles.statValue}>2</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Ionicons
                name="checkmark-done-outline"
                size={18}
                color="#9DB5BA"
              />
              <Text style={styles.statLabel}>Verlopen</Text>
            </View>
            <Text style={styles.statValue}>5</Text>
          </View>
        </View>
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
  brand: {
    fontSize: 34,
    fontWeight: "700",
    color: colors.accent,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: "#9DB5BA",
    textAlign: "center",
    marginTop: 4,
    marginBottom: 28,
  },
  profileCard: {
    backgroundColor: "#081E24",
    borderWidth: 1,
    borderColor: "#193A42",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    gap: 16,
  },
  avatarBox: {
    width: 112,
    height: 112,
    borderRadius: 22,
    backgroundColor: colors.background,
    borderWidth: 2,
    borderColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 8,
  },
  username: {
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: 1,
    color: colors.text,
  },
  statsRow: {
    flexDirection: "row",
    width: "100%",
    gap: 12,
    marginTop: 4,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: "#193A42",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: "center",
    gap: 6,
  },
  statHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#9DB5BA",
  },
  statValue: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.text,
  },
});

export default Profile;