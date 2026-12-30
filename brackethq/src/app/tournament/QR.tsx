import React from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import QRCode from "react-native-qrcode-svg";
import { useLocalSearchParams } from "expo-router";
import { colors } from "../../stylingcolors";

const Profile = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  if (!id) {
    Alert.alert("Er is geen id gevonden");
  }

  const qr = `brackethq://tournament/${id}`;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.brand}>BracketHQ</Text>

      <View style={styles.headerRule} />
      <Text style={styles.title}>QR-CODE TOERNOOI</Text>

      <View style={styles.centerWrap}>
        <View style={styles.scannerFrame}>
            
          <View style={[styles.corner, styles.cornerTL]} />
          <View style={[styles.corner, styles.cornerTR]} />
          <View style={[styles.corner, styles.cornerBL]} />
          <View style={[styles.corner, styles.cornerBR]} />

          <View style={styles.qrCard}>
            <QRCode value={qr} size={210} backgroundColor="#FFFFFF" color="#010101"/>
          </View>
        </View>
        <Text>{qr}</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  brand: {
    fontSize: 34,
    fontWeight: "700",
    color: colors.accent,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  headerRule: {
    height: 2,
    backgroundColor: "#143D38",
    marginTop: 18,
    marginBottom: 14,
    borderRadius: 999,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.text,
    textAlign: "center",
    letterSpacing: 1.8,
  },
  centerWrap: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 48,
  },
  scannerFrame: {
    width: 274,
    height: 274,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  qrCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 18,
    elevation: 10,
  },
  corner: {
    position: "absolute",
    width: 34,
    height: 34,
    borderColor: colors.accent,
  },
  cornerTL: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 12,
  },
  cornerTR: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 12,
  },
  cornerBL: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 12,
  },
  cornerBR: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 12,
  },
});

export default Profile;