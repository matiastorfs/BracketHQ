import { useContext, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../../stylingcolors";
import { Tournament } from "../../../types/tournament";
import { supabase } from "../../../lib/supabase";
import NotLoggedIn from "../../notLoggedInPage";
import { AuthContext } from "@/context/AuthContext";
import { router } from "expo-router";

export default function AddProject() {
  const { session, loading } = useContext(AuthContext);

    const [tournamentName, setTournamentName] = useState("");
    const [game, setGame] = useState("FIFA 24");
    const [isTeam, setIsTeam] = useState(true);
    const [playerCount, setPlayerCount] = useState(8);
    const [playersPerTeam, setPlayersPerTeam] = useState(2);

    if (!session) {
      return <NotLoggedIn />;
    }

    const hostName = session.user.user_metadata?.username;
    const hostId = session.user.id;

    const decreaseTeamSize = () => {
      if (playersPerTeam > 1) {
        setPlayersPerTeam(playersPerTeam - 1);
      }
    };

    const increaseTeamSize = () => {
      setPlayersPerTeam(playersPerTeam + 1);
    };
    
  const saveTournament = async () => {
      if (!tournamentName) {
        Alert.alert("Let op", "Vul eerst een toernooi naam in.");
        return;
    }

  const insertData: Tournament = {
    name: tournamentName,
    game: game,
    participant_count: playerCount,
    is_team: isTeam,
    players_per_team: isTeam ? playersPerTeam : null,
    status: "actief",
    host_name: hostName,
    host_id: hostId,
  };
  
  const { data, error } = await supabase.from("tournaments").insert(insertData).select("id, host_id").single();


  if (error) {
    Alert.alert("Fout", error.message);
    return;
  }

  const activeTournament = session.user.user_metadata?.active_tournaments
  await supabase.auth.updateUser({
    data: {
      active_tournaments: activeTournament + 1,
    },
  });

  Alert.alert("Gelukt", "Toernooi toegevoegd");
  setTournamentName("");

  const tournamentId = data.id;
  
  router.push({
    pathname: "/addProject/participants",
    params: { id: tournamentId },
  });
};

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.brandTitle}>BracketHQ</Text>

        <Text style={styles.wizardLabel}>WIZARD 1/2</Text>
        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>

        <Text style={styles.heading}>NIEUW TOERNOOI AANMAKEN</Text>

        
        <Text style={styles.fieldLabel}>Toernooi Naam</Text>
        <TextInput
          value={tournamentName}
          onChangeText={setTournamentName}
          placeholder="bijv. FIFA 24 Weekend Cup"
          placeholderTextColor="#6E8A90"
          style={styles.inputActive}
        />

        <Text style={styles.fieldLabel}>Game</Text>
        <TextInput
          value={game}
          onChangeText={setGame}
          placeholder="bijv. FIFA 24"
          placeholderTextColor="#6E8A90"
          style={styles.inputActive}
        />

        <Text style={styles.fieldLabel}>Aantal Teams/Spelers</Text>
        <View style={styles.row}>
          <Pressable
            onPress={() => setIsTeam(true)}
            style={[styles.segment, isTeam && styles.segmentActive]}
          >
            <Text style={isTeam ? styles.segmentActiveText : styles.segmentText}>
              👥 TEAM (vs TEAM)
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setIsTeam(false)}
            style={[styles.segment, !isTeam && styles.segmentActive]}
          >
            <Text style={!isTeam ? styles.segmentActiveText : styles.segmentText}>
              👤 SOLO (vs SOLO)
            </Text>
          </Pressable>
        </View>

        <View style={styles.row}>
          <Pressable
            onPress={() => setPlayerCount(2)}
            style={[styles.segment, playerCount === 2 && styles.segmentActive]}
          >
            <Text style={playerCount === 2 ? styles.segmentActiveText : styles.segmentText}>
              2 {isTeam ? "teams" : "spelers"}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setPlayerCount(4)}
            style={[styles.segment, playerCount === 4 && styles.segmentActive]}
          >
            <Text style={playerCount === 4 ? styles.segmentActiveText : styles.segmentText}>
              4 {isTeam ? "teams" : "spelers"}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setPlayerCount(8)}
            style={[styles.segment, playerCount === 8 && styles.segmentActive]}
          >
            <Text style={playerCount === 8 ? styles.segmentActiveText : styles.segmentText}>
              8 {isTeam ? "teams" : "spelers"}
            </Text>
          </Pressable>
        </View>

        {isTeam && (
          <View>
            <Text style={styles.fieldLabel}>Aantal spelers per team</Text>
            <View style={styles.stepperRow}>
              <Pressable 
                onPress={decreaseTeamSize} 
                style={styles.stepperBtn}>
                <Text style={styles.minus}>−</Text>
              </Pressable>

              <Text style={styles.value}>
                {playersPerTeam} spelers per team
                </Text>

              <Pressable 
                onPress={increaseTeamSize} 
                style={styles.stepperBtn}>
                <Text style={styles.plus}>+</Text>
              </Pressable>
            </View>
          </View>
        )}

        <Pressable style={styles.button} onPress={() => saveTournament()}>
          <Text style={styles.buttonText}>Toernooi Aanmaken →</Text>
        </Pressable>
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
    width: "50%",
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