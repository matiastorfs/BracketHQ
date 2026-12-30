import { useCallback, useContext, useState } from "react";
import {  Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import Constants from "expo-constants";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../stylingcolors";
import { supabase } from "../../lib/supabase";
import { Tournament } from "../../types/tournament";
import { AuthContext } from "../../context/AuthContext";

interface MatchRecord {
  id: string;
  tournament_id: string;
  round: number;
  match_number: number;
  slot1_name: string | null;
  slot2_name: string | null;
  winner_name: string | null;
}

interface TeamRoster {
  name: string;
  players: string[];
}

const TournamentDetailPage = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useContext(AuthContext);

  const [tournament, setTournament] = useState<Tournament | null>(null);
  const [teamRosters, setTeamRosters] = useState<TeamRoster[]>([]);
  const [soloPlayers, setSoloPlayers] = useState<string[]>([]);
  const [matches, setMatches] = useState<MatchRecord[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  async function createInitialBracket(tournamentId: string, participantNames: string[]) {
    await supabase.from("tournament_matches").delete().eq("tournament_id", tournamentId);

    const newMatches = [];
    const round1Count = participantNames.length / 2;

    for (let i = 0; i < round1Count; i++) {
      newMatches.push({
        tournament_id: tournamentId,
        round: 1,
        match_number: i + 1,
        slot1_name: participantNames[i * 2] ?? null,
        slot2_name: participantNames[i * 2 + 1] ?? null,
        winner_name: null,
      });
    }

    let round = 2;
    let count = round1Count / 2;
    while (count >= 1) {
      for (let i = 0; i < count; i++) {
        newMatches.push({
          tournament_id: tournamentId,
          round,
          match_number: i + 1,
          slot1_name: null,
          slot2_name: null,
          winner_name: null,
        });
      }
      round++;
      count = count / 2;
    }

    const { data, error } = await supabase
      .from("tournament_matches")
      .insert(newMatches)
      .select("*");

    if (error) {
      console.log("Bracket insert error:", error.message);
      return [];
    }
    return data ?? [];
  }

  async function fetchTournamentData() {
    if (!id) return;

    const { data: tournamentData, error: tournamentError } = await supabase
      .from("tournaments")
      .select("*")
      .eq("id", id)
      .single();

    if (tournamentError) {
      console.log("Tournament fetch error:", tournamentError.message);
    }

    setTournament(tournamentData ?? null);
    if (!tournamentData) return;

    let bracketNames: string[] = [];

    if (tournamentData.is_team) {
      const { data: teams } = await supabase
        .from("tournament_teams")
        .select("id, name, seed")
        .eq("tournament_id", tournamentData.id)
        .order("seed", { ascending: true });

      const { data: players } = await supabase
        .from("tournament_players")
        .select("team_id, name")
        .eq("tournament_id", tournamentData.id);

      const teamList = teams ?? [];
      const playerList = players ?? [];

      setTeamRosters(
        teamList.map((team) => ({
          name: team.name,
          players: playerList.filter((p) => p.team_id === team.id).map((p) => p.name),
        }))
      );
      setSoloPlayers([]);
      bracketNames = teamList.map((t) => t.name);
    } else {
      const { data: players } = await supabase
        .from("tournament_players")
        .select("name")
        .eq("tournament_id", tournamentData.id)
        .is("team_id", null);

      const names = (players ?? []).map((p) => p.name);
      setTeamRosters([]);
      setSoloPlayers(names);
      bracketNames = names;
    }

    const { data: savedMatches } = await supabase
      .from("tournament_matches")
      .select("*")
      .eq("tournament_id", tournamentData.id)
      .order("round", { ascending: true })
      .order("match_number", { ascending: true });

    if ((!savedMatches || savedMatches.length === 0) && session?.user?.id === tournamentData.host_id) {
      const generated = await createInitialBracket(tournamentData.id, bracketNames);
      setMatches(generated);
    } else {
      setMatches(savedMatches ?? []);
    }
  }

  async function handleRefresh() {
    setRefreshing(true);
    try {
      await fetchTournamentData();
    } finally {
      setRefreshing(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      fetchTournamentData();
    }, [id, session?.user?.id])
  );

  if (!tournament) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.infoText}>Tournament not found</Text>
      </SafeAreaView>
    );
  }

  const isHost = session?.user?.id === tournament.host_id;

  function handleEditParticipants() {
    if (!tournament) return;

    router.push({
      pathname: "/addProject/participants",
      params: { id: tournament.id },
    });
  }

  async function advanceWinner(match: MatchRecord, winnerName: string | null) {
    if (!isHost || !winnerName || !tournament) return;

    const { error } = await supabase
      .from("tournament_matches")
      .update({ winner_name: winnerName })
      .eq("id", match.id);

    if (error) {
      console.log("Winner update error:", error.message);
      return;
    }

    const nextRound = match.round + 1;
    const nextMatchNumber = Math.ceil(match.match_number / 2);
    const goesIntoSlot1 = match.match_number % 2 === 1;

    const nextMatch = matches.find(
      (m) => m.round === nextRound && m.match_number === nextMatchNumber
    );

    if (nextMatch) {
      const { error: nextError } = await supabase
        .from("tournament_matches")
        .update(goesIntoSlot1 ? { slot1_name: winnerName } : { slot2_name: winnerName })
        .eq("id", nextMatch.id);

      if (nextError) {
        console.log("Next match update error:", nextError.message);
        return;
      }
    } else {
      const { data: updatedTournament, error: statusError } = await supabase
        .from("tournaments")
        .update({ status: "Klaar" })
        .eq("id", tournament.id)
        .select("id, status")
        .single();

      if (statusError) {
        console.log("Status update error:", statusError.message);
        return;
      }

      console.log("Updated tournament status:", updatedTournament);
      setTournament({ ...tournament, status: "Klaar" });
    }

    await fetchTournamentData();
  }

  function getTeamPlayers(teamName: string | null) {
    if (!tournament || !tournament.is_team || !teamName) return [];
    return teamRosters.find((t) => t.name === teamName)?.players ?? [];
  }

  const rounds: number[] = [];
  for (const m of matches) {
    if (!rounds.includes(m.round)) {
      rounds.push(m.round);
    }
  }
  rounds.sort((a, b) => a - b);

  function handleMakeQRCodeButton() {
    if (!tournament) return;

    router.push(`/tournament/QR?id=${tournament.id}`);
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.brand}>BracketHQ</Text>
      <Text style={styles.title}>{tournament.name}</Text>
      <Text style={styles.infoText}>
        {tournament.game} · {tournament.participant_count}{" "}
        {tournament.is_team ? "teams" : "players"}
        {tournament.is_team && tournament.players_per_team
          ? ` · ${tournament.players_per_team} per team`
          : ""}
        {" · "}
        {tournament.status}
      </Text>

      {
        isHost && (
          <View style={styles.hostActions}>
            <Pressable style={styles.editButton} onPress={handleEditParticipants}>
              <Text style={styles.editButtonText}>Edit participants</Text>
            </Pressable>

            <Pressable style={styles.Button} onPress={handleMakeQRCodeButton}>
              <Text style={styles.ButtonText}>QR Code</Text>
            </Pressable>
          </View>
        )
      }

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.verticalScroll}
        nestedScrollEnabled
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.accent}
            colors={[colors.accent]}
          />
        }
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.bracketScroll}
          nestedScrollEnabled
        >
          <View style={styles.roundsRow}>
            {rounds.map((roundNumber, roundIndex) => {
              const roundMatches = matches.filter((m) => m.round === roundNumber);
              const isFinal = roundIndex === rounds.length - 1;
              const roundLabel = isFinal ? "Final" : `Round ${roundNumber}`;

              return (
                <View key={`round-${roundNumber}`} style={styles.roundColumn}>
                  <Text style={styles.roundTitle}>{roundLabel}</Text>

                  <View style={styles.roundMatchesWrap}>
                    {roundMatches.map((match) => {
                      const slot1Players = getTeamPlayers(match.slot1_name);
                      const slot2Players = getTeamPlayers(match.slot2_name);
                      const isLive =
                        Boolean(match.slot1_name) &&
                        Boolean(match.slot2_name) &&
                        !match.winner_name;

                      return (
                        <View key={match.id} style={styles.matchConnectorRow}>
                          <View style={[styles.matchBox, isLive && styles.matchBoxLive]}>
                            {isLive && <Text style={styles.liveTag}>Live</Text>}

                            <Pressable
                              style={[
                                styles.slotRow,
                                Boolean(match.slot1_name && match.winner_name === match.slot1_name) &&
                                  styles.slotWinner,
                              ]}
                              onPress={() => advanceWinner(match, match.slot1_name)}
                            >
                              <View style={styles.slotHeader}>
                                <Text style={styles.slotText}>{match.slot1_name ?? "—"}</Text>
                                {Boolean(match.slot1_name && match.winner_name === match.slot1_name) && (
                                  <Text style={styles.checkMark}>✓</Text>
                                )}
                              </View>
                              {slot1Players.map((player, index) => (
                                <Text key={`s1-${index}`} style={styles.slotPlayer}>
                                  {player}
                                </Text>
                              ))}
                            </Pressable>

                            <Pressable
                              style={[
                                styles.slotRow,
                                styles.slotLast,
                                Boolean(match.slot2_name && match.winner_name === match.slot2_name) &&
                                  styles.slotWinner,
                              ]}
                              onPress={() => advanceWinner(match, match.slot2_name)}
                            >
                              <View style={styles.slotHeader}>
                                <Text style={styles.slotText}>{match.slot2_name ?? "—"}</Text>
                                {Boolean(match.slot2_name && match.winner_name === match.slot2_name) && (
                                  <Text style={styles.checkMark}>✓</Text>
                                )}
                              </View>
                              {slot2Players.map((player, index) => (
                                <Text key={`s2-${index}`} style={styles.slotPlayer}>
                                  {player}
                                </Text>
                              ))}
                            </Pressable>
                          </View>

                          {!isFinal && <View style={styles.connectorLine} />}
                        </View>
                      );
                    })}
                  </View>
                </View>
              );
            })}
          </View>
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingTop: Constants.statusBarHeight + 8,
    backgroundColor: colors.background,
  },
  brand: {
    fontSize: 30,
    fontWeight: "700",
    color: colors.accent,
    textAlign: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.text,
    textAlign: "center",
    marginTop: 4,
  },
  infoText: {
    fontSize: 13,
    color: "#9DB5BA",
    textAlign: "center",
    marginTop: 4,
    marginBottom: 14,
  },
  hostActions: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  editButton: {
    flex: 1,
    backgroundColor: "#24D67B",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  editButtonText: {
    color: "#041612",
    fontSize: 13,
    fontWeight: "700",
  },
  Button: {
    backgroundColor: "#081E24",
    borderWidth: 1,
    borderColor: "#193A42",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: "center",
  },
  ButtonText: {
    color: "#9DB5BA",
    fontSize: 13,
    fontWeight: "700",
  },
  verticalScroll: {
    flexGrow: 1,
  },
  bracketScroll: {
    padding: 16,
    paddingBottom: 40,
  },
  roundsRow: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: 18,
  },
  roundColumn: {
    width: 215,
  },
  roundTitle: {
    color: "#9DB5BA",
    fontSize: 11,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  roundMatchesWrap: {
    flex: 1,
    justifyContent: "space-around",
    gap: 16,
  },
  matchConnectorRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  matchBox: {
    flex: 1,
    backgroundColor: "#081E24",
    borderWidth: 1,
    borderColor: "#193A42",
    borderRadius: 10,
    overflow: "hidden",
  },
  matchBoxLive: {
    borderColor: "#24D67B",
    borderWidth: 1.5,
  },
  liveTag: {
    backgroundColor: "#0F3828",
    color: "#24D67B",
    fontSize: 10,
    fontWeight: "700",
    textAlign: "center",
    paddingVertical: 3,
  },
  slotRow: {
    paddingVertical: 9,
    paddingHorizontal: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#132D35",
  },
  slotLast: {
    borderBottomWidth: 0,
  },
  slotWinner: {
    backgroundColor: "#123A2A",
  },
  slotHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  slotText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "700",
  },
  checkMark: {
    color: "#24D67B",
    fontWeight: "800",
    fontSize: 14,
  },
  slotPlayer: {
    color: "#9DB5BA",
    fontSize: 11,
    marginTop: 2,
    marginLeft: 4,
  },
  connectorLine: {
    width: 18,
    height: 2,
    backgroundColor: "#23545E",
  },
});

export default TournamentDetailPage;