import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../stylingcolors";

export default function AddProject() {
    const [tournamentName, setTournamentName] = useState("");
    
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.brandTitle}>BracketHQ</Text>

        <Text style={styles.wizardLabel}>WIZARD 1/3</Text>
        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>

        <Text style={styles.heading}>NIEUW TOERNOOI AANMAKEN</Text>

        <Text style={styles.fieldLabel}>Toernooi Naam</Text>
        <TextInput
        onChangeText={setTournamentName}
        placeholder="bijv. FIFA 24 Weekend Cup"
        placeholderTextColor="#6E8A90"
        style={styles.inputActive}
        />

        <Text style={styles.fieldLabel}>Game Selectie</Text>
        <View style={styles.box}>
          <Text style={styles.mutedText}>🎮  Kies een game...</Text>
        </View>

        <Text style={styles.fieldLabel}>Aantal Teams/Spelers</Text>
        <View style={styles.row}>
          <View style={[styles.segment, styles.segmentActive]}>
            <Text style={styles.segmentActiveText}>👥 TEAM (vs TEAM)</Text>
          </View>
          <View style={styles.segment}>
            <Text style={styles.segmentText}>👤 SOLO (vs SOLO)</Text>
          </View>
        </View>

        <View style={styles.stepperRow}>
          <View style={styles.stepperBtn}>
            <Text style={styles.minus}>−</Text>
          </View>
          <Text style={styles.value}>8 teams/spelers</Text>
          <View style={styles.stepperBtn}>
            <Text style={styles.plus}>+</Text>
          </View>
        </View>

        <Text style={styles.fieldLabel}>Aantal spelers per team</Text>
        <View style={styles.stepperRow}>
          <View style={styles.stepperBtn}>
            <Text style={styles.minus}>−</Text>
          </View>
          <Text style={styles.value}>2 spelers per team</Text>
          <View style={styles.stepperBtn}>
            <Text style={styles.plus}>+</Text>
          </View>
        </View>

        <Text style={styles.fieldLabel}>Toernooi Type</Text>
        <View style={styles.row}>
          <View style={[styles.segment, styles.segmentActive]}>
            <Text style={styles.segmentActiveText}>SINGLE EL.</Text>
          </View>
          <View style={styles.segment}>
            <Text style={styles.segmentText}>ROUND ROBIN</Text>
          </View>
        </View>

        <Text style={styles.fieldLabel}>Toernooi Datum &amp; Tijd</Text>
        <View style={styles.box}>
          <Text style={styles.mutedText}>Dtl: Datum &amp; Tijd</Text>
          <Text style={styles.mutedText}>🕒</Text>
        </View>

        <Text style={styles.draftText}>
          Of <Text style={styles.accentText}>[ Toevoegen aan concepten ]</Text>
        </Text>

        <View style={styles.button}>
          <Text style={styles.buttonText}>Toernooi Aanmaken →</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 110,
  },
  brandTitle: {
    color: colors.accent,
    fontSize: 34,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 10,
  },
  wizardLabel: {
    color: "#9DB5BA",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
    letterSpacing: 1,
    marginBottom: 8,
  },
  progressTrack: {
    height: 3,
    backgroundColor: "#132D35",
    marginBottom: 20,
  },
  progressFill: {
    width: "33%",
    height: "100%",
    backgroundColor: colors.accent,
  },
  heading: {
    color: colors.text,
    fontSize: 19,
    fontWeight: "700",
    marginBottom: 16,
  },
  fieldLabel: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  inputActive: {
    backgroundColor: "#081E24",
    borderWidth: 1.5,
    borderColor: colors.accent,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: colors.text,
    marginBottom: 16,
  },
  box: {
    backgroundColor: "#081E24",
    borderWidth: 1,
    borderColor: "#193A42",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  mutedText: {
    color: "#6E8A90",
    fontSize: 15,
  },
  row: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  segment: {
    flex: 1,
    backgroundColor: "#081E24",
    borderWidth: 1,
    borderColor: "#193A42",
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: "center",
  },
  segmentActive: {
    borderColor: colors.accent,
    backgroundColor: "#0C2B30",
  },
  segmentText: {
    color: "#7E9A9F",
    fontSize: 12,
    fontWeight: "600",
  },
  segmentActiveText: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: "600",
  },
  stepperRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  stepperBtn: {
    width: 44,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#081E24",
    borderWidth: 1,
    borderColor: "#193A42",
    alignItems: "center",
    justifyContent: "center",
  },
  minus: {
    color: "#43C6A8",
    fontSize: 22,
  },
  plus: {
    color: colors.accent,
    fontSize: 22,
  },
  value: {
    color: colors.text,
    fontSize: 16,
  },
  draftText: {
    color: "#8EA9AE",
    fontSize: 13,
    textAlign: "center",
    marginBottom: 12,
  },
  accentText: {
    color: colors.accent,
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#24D67B",
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
  },
  buttonText: {
    color: "#041612",
    fontSize: 17,
    fontWeight: "700",
  },
});