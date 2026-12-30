import { useContext, useState } from "react";
import { Alert, Pressable, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import Constants from "expo-constants";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../../stylingcolors";
import { AuthContext } from "../../../context/AuthContext";
import { router } from "expo-router";
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';

const Settings = () => {
  const [isLightMode, setIsLightMode] = useState(false);
  const { signOut } = useContext(AuthContext);

  const handleAccountPress = () => {

  };

  const handleNotificationsPress = () => {

  };

  const handleToggleLightMode = (value: boolean) => {
    setIsLightMode(value);
  };

  const handleScanQrCodeButton = () => {
    router.push("/QRScanner");
  };

  const handleLogout = async () => {
    await signOut();
    router.replace("/");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.brand}>BracketHQ</Text>
      <Text style={styles.subtitle}>Instellingen</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            activeOpacity={0.7}
            onPress={handleAccountPress}
          >
            <View style={styles.rowLeft}>
              <Ionicons
                name="person-circle-outline"
                size={20}
                color={colors.accent}
              />
              <Text style={styles.rowLabel}>Accountgegevens</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9DB5BA" />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.row}
            activeOpacity={0.7}
            onPress={handleNotificationsPress}
          >
            <View style={styles.rowLeft}>
              <Ionicons
                name="notifications-outline"
                size={20}
                color={colors.accent}
              />
              <Text style={styles.rowLabel}>Meldingen</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9DB5BA" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Weergave</Text>

        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons
                name="sunny-outline"
                size={20}
                color={isLightMode ? colors.accent : "#9DB5BA"}
              />
              <Text style={styles.rowLabel}>Lichte modus</Text>
            </View>
            <Switch
              value={isLightMode}
              onValueChange={handleToggleLightMode}
              trackColor={{ false: "#193A42", true: colors.accent }}
              thumbColor={colors.text}
            />
          </View>
        </View>
      
      <Pressable style={styles.card} onPress={handleScanQrCodeButton}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons
                name="qr-code-outline"
                size={20}
                color={"#9DB5BA"}
              />
              <Text style={styles.rowLabel}>Scan QR Code</Text>
            </View>
          </View>
        </Pressable>

      </View>

      <View style={styles.section}>
        <TouchableOpacity
          style={styles.logoutButton}
          activeOpacity={0.75}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={20} color="#F87171" />
          <Text style={styles.logoutText}>Uitloggen</Text>
        </TouchableOpacity>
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
  section: {
    marginBottom: 20,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
    color: "#9DB5BA",
    paddingHorizontal: 4,
  },
  card: {
    backgroundColor: "#081E24",
    borderWidth: 1,
    borderColor: "#193A42",
    borderRadius: 16,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
    paddingHorizontal: 16,
    minHeight: 54,
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: "#193A42",
    marginHorizontal: 16,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#081E24",
    borderWidth: 1,
    borderColor: "#5C2428",
    borderRadius: 14,
    paddingVertical: 15,
    marginTop: 4,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#F87171",
  },
});

export default Settings;