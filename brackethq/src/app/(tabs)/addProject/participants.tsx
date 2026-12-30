import { useContext, useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../../stylingcolors";
import { supabase } from "../../../lib/supabase";
import NotLoggedIn from "../../notLoggedInPage";
import { AuthContext } from "@/context/AuthContext";
import { router, useLocalSearchParams } from "expo-router";
import type { TournamentPlayer, TournamentTeam } from "../../../types/tournament";

export default function Participants() {
  const { session, loading } = useContext(AuthContext);
  const { id } = useLocalSearchParams<{ id?: string }>();

  const [names, setNames] = useState<string[]>([]);
  const [isTeam, setIsTeam] = useState(true);
  const [playersByTeam, setPlayersByTeam] = useState<string[][]>([]);
  const [isHost, setIsHost] = useState(true);
  const [saving, setSaving] = useState(false);

  if (!session) {
    return <NotLoggedIn />;
  }

  useEffect(() => {
    async function loadTournamentAndParticipants() {
      const { data: tournament, error } = await supabase
        .from("tournaments")
        .select("host_id, is_team, participant_count, players_per_team")
        .eq("id", id)
        .single();

      if (error || !tournament) {
        Alert.alert("Fout bij laden");
        return;
      }

      const isUserHost = tournament.host_id === session?.user.id;
      setIsHost(isUserHost);

      const isBracketWithTeams = tournament.is_team;
      const playerCount = tournament.participant_count ?? 0;
      const perTeam = isBracketWithTeams ? (tournament.players_per_team ?? 0) : 0;

      const list = [];
      const playerList = [];
      let playerNumber = 1; //basisnummers van elke speler

      for (let i = 0; i < playerCount; i++) {
        list.push(isBracketWithTeams ? `Team ${i + 1}` : `Speler ${i + 1}`);

        const teamPlayers: string[] = [];
        for (let j = 0; j < perTeam; j++) {
          teamPlayers.push(`Speler ${playerNumber}`);
          playerNumber++;
        }
        playerList.push(teamPlayers);
      }

      if (isBracketWithTeams) {
        const { data: savedTeams, error: teamsError } = await supabase
          .from("tournament_teams")
          .select("id, name, seed")
          .eq("tournament_id", id)
          .order("seed", { ascending: true });

        const { data: savedPlayers, error: playersError } = await supabase
          .from("tournament_players")
          .select("team_id, name")
          .eq("tournament_id", id);

        if (teamsError || playersError) {
          Alert.alert("Fout bij laden");
        } else if (savedTeams && savedTeams.length > 0) {
          for (let i = 0; i < playerCount; i++) {
            const team = savedTeams[i];

            if (team) {
              list[i] = team.name;
              const teamPlayers = (savedPlayers ?? []).filter((p) => p.team_id === team.id);

              for (let j = 0; j < perTeam; j++) {
                if (teamPlayers[j]) {
                  playerList[i][j] = teamPlayers[j].name;
                }
              }
            }
          }
        }
      } else {
        const { data: soloData, error: soloError } = await supabase
        .from("tournament_players")
        .select("name")
        .eq("tournament_id", id)
        .is("team_id", null);

        if (soloError) {
          Alert.alert("Fout bij laden");
        } else if (soloData && soloData.length > 0) {
          for (let i = 0; i < playerCount; i++) {
            if (soloData[i]) {
              list[i] = soloData[i].name;
            }
          }
        }
      }

      setIsTeam(isBracketWithTeams);
      setNames(list);
      setPlayersByTeam(playerList);
    }

    loadTournamentAndParticipants();
  }, [id, session, loading]);

  const updateName = (index: number, text: string) => {
    const copy = [...names];
    copy[index] = text;
    setNames(copy);
  };

  const updatePlayerName = (teamIndex: number, playerIndex: number, text: string) => {
    const copy = [...playersByTeam];
    const teamCopy = [...copy[teamIndex]];
    teamCopy[playerIndex] = text;
    copy[teamIndex] = teamCopy;
    setPlayersByTeam(copy);
  };

  const saveTournament = async () => {
    if (!id || !isHost) {
      Alert.alert("Geen toegang", "Alleen de host kan deelnemers opslaan.");
      return;
    }

    setSaving(true);

    const { error: delPlayersError } = await supabase.from("tournament_players").delete().eq("tournament_id", id);

    if (delPlayersError) {
      setSaving(false);
      Alert.alert("Fout bij opslaan");
      return;
    }

    if (isTeam) {
      const { error: delTeamsError } = await supabase.from("tournament_teams").delete().eq("tournament_id", id);

      if (delTeamsError) {
        setSaving(false);
        Alert.alert("Fout bij opslaan");
        return;
      }

      for (let i = 0; i < names.length; i++) {
        const teamRow: TournamentTeam = {
          tournament_id: id,
          name: names[i] || `Team ${i + 1}`,
          seed: i + 1,
        };

        const { data: newTeam, error: teamError } = await supabase
          .from("tournament_teams")
          .insert(teamRow)
          .select("id")
          .single();

        if (teamError || !newTeam) {
          setSaving(false);
          Alert.alert("Fout bij opslaan");
          return;
        }

        const teamPlayers = playersByTeam[i];
        for (let j = 0; j < teamPlayers.length; j++) {
          const playerRow: TournamentPlayer = {
            tournament_id: id,
            team_id: newTeam.id,
            name: teamPlayers[j] || `Speler ${j + 1}`,
          };

          const { error: playerError } = await supabase.from("tournament_players").insert(playerRow);

          if (playerError) {
            setSaving(false);
            Alert.alert("Fout bij opslaan");
            return;
          }
        }
      }
    } else {
      for (let i = 0; i < names.length; i++) {
        const soloList: TournamentPlayer = {
          tournament_id: id,
          team_id: null,
          name: names[i] || `Speler ${i + 1}`,
        };

        const { error: soloError } = await supabase.from("tournament_players").insert(soloList);

        if (soloError) {
          setSaving(false);
          Alert.alert("Fout bij opslaan");
          return;
        }
      }
    }

    setSaving(false);

    router.replace("/");
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.brandTitle}>BracketHQ</Text>

        <Text style={styles.wizardLabel}>WIZARD 2/2</Text>
        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>

        <Text style={styles.heading}>TEAMS/SPELERS INVULLEN</Text>

        {
            names.map((teamName, index) => (
            <View key={"item-" + index} style={{ marginBottom: 18 }}>
                <Text style={styles.fieldLabel}>
                {isTeam ? `Team ${index + 1}` : `Speler ${index + 1}`}
                </Text>
                <TextInput
                value={teamName}
                onChangeText={(tekst) => updateName(index, tekst)}
                style={styles.inputActive}
                />

                {
                    isTeam && playersByTeam[index]?.map((player, playerIndex) => (
                        <View
                        key={"player-" + index + "-" + playerIndex}
                        style={{ marginLeft: 14, marginBottom: 6 }}
                        >
                        <Text style={styles.mutedText}>- Speler {playerIndex + 1}</Text>
                        <TextInput
                            value={player}
                            onChangeText={(tekst) => updatePlayerName(index, playerIndex, tekst)}
                            style={styles.inputActive}
                        />
                        </View>
                    ))
                }
            </View>
            ))
        }

        <Pressable
          style={styles.button}
          onPress={saveTournament}
        >
          <Text style={styles.buttonText}>{saving ? "Opslaan..." : "Opslaan"}</Text>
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
    width: "100%",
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
    fontSize: 20,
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
  mutedText: {
    color: "#6E8A90",
    fontSize: 15,
    marginBottom: 8,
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