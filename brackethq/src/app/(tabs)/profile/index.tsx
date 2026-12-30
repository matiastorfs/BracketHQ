import React, { useContext, useState } from "react";
import { Alert, StyleSheet, Text, View, Image, Pressable } from "react-native";
import Constants from "expo-constants";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../../stylingcolors";
import NotLoggedIn from "../../notLoggedInPage";
import { AuthContext } from "../../../context/AuthContext";
import * as ImagePicker from 'expo-image-picker';
import { supabase } from "../../../lib/supabase";

const Profile = () => {
  const { session, loading } = useContext(AuthContext);
  const [image, setImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);


  if (!session) {
    return <NotLoggedIn />;
  }

  const username = session.user.user_metadata?.username;
  const activeTournaments = session.user.user_metadata?.active_tournaments;
  const expiredTournaments = session.user.user_metadata?.expired_tournaments;

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert('Toegang nodig', 'Geef toegang om je galerij te openen');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  
  const avatar_url = session?.user.user_metadata?.avatar_url ?? null


  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.brand}>BracketHQ</Text>
      <Text style={styles.subtitle}>Mijn profiel</Text>

        <View style={styles.profileCard}>
        <Pressable style={styles.avatarBox} onPress={pickImage}>
          {
            image && <Image source={{ uri: image }} />
          }
        </Pressable>

        <Text style={styles.username}>{username}</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Ionicons name="people-outline" size={18} color={colors.accent} />
              <Text style={styles.statLabel}>Actief</Text>
            </View>
            <Text style={styles.statValue}>{activeTournaments}</Text>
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
            <Text style={styles.statValue}>{expiredTournaments}</Text>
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