import React, { useContext, useState } from "react";
import {  ActivityIndicator, Alert, StyleSheet, Text, View, Image, Pressable  } from "react-native";
import Constants from "expo-constants";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../../stylingcolors";
import NotLoggedIn from "../../notLoggedInPage";
import { AuthContext } from "../../../context/AuthContext";
import * as ImagePicker from "expo-image-picker";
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
  const avatar_url = session?.user.user_metadata?.avatar_url ?? null;
  const displayedAvatar = image ?? avatar_url;

  const uploadAvatar = async (uri: string, userId: string) => {

    setUploading(true);
    
    try {
      const response = await fetch(uri);
      const arrayBuffer = await response.arrayBuffer();
      const filePath = `${userId}/avatar.jpg`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, arrayBuffer, {
          contentType: "image/jpeg",
          upsert: true,
        });

      if (uploadError) {
        Alert.alert("Fout bij uploaden")
      }

      const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);
      const publicUrl = data.publicUrl;

      const { error: updateError } = await supabase.auth.updateUser({
        data: { avatar_url: publicUrl },
      });

      if (updateError) {
        Alert.alert("Error met updaten")
      };

      setImage(publicUrl);
    } catch (error: any) {
      Alert.alert("Kon profielfoto niet opslaan.");
    } finally {
      setUploading(false);
    }
  };

  const pickImage = async () => {
  if (uploading) return;
  setUploading(true); //Ik laat het hier laden omdat het er raar uit ziet als ik klik en het menu nog niet open gaat

  try {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert("Geef toegang om je galerij te openen");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      const localUri = result.assets[0].uri;
      setImage(localUri);
      await uploadAvatar(localUri, session.user.id);
    }
  } finally {
    setUploading(false);
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.brand}>BracketHQ</Text>
      <Text style={styles.subtitle}>Mijn profiel</Text>

      <View style={styles.profileCard}>
        <Pressable
          style={styles.avatarBox}
          onPress={pickImage}
          disabled={uploading}
        >
          {
            displayedAvatar ?
            (<Image source={{ uri: displayedAvatar }} style={styles.avatarImage} />) 
            : (<Ionicons name="person-outline" size={40} color={colors.accent} />
            )
          }
          {
            uploading && (
              <View style={styles.uploadingOverlay}>
                <ActivityIndicator color={colors.text}/>
              </View>
            )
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
    overflow: "hidden",
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 8,
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  uploadingOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(8, 30, 36, 0.7)",
    alignItems: "center",
    justifyContent: "center",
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