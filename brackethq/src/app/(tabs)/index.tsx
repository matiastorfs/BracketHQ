import { useCallback, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, useFocusEffect } from "expo-router";
import { colors } from "../../stylingcolors";
import { Tournament } from "../../types/tournament";
import { supabase } from "../../lib/supabase";
import { StyleSheet, Text, Alert, FlatList, Pressable } from "react-native";

const Index = () => {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadTournaments = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    const { data, error } = await supabase.from("tournaments").select("*");

    if (error) {
      Alert.alert("Fout bij laden");
      setLoading(false);
      setRefreshing(false);
      return;
    }

    setTournaments(data ?? []);
    setLoading(false);
    setRefreshing(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadTournaments();
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>BracketHQ</Text>
      <Text style={styles.subtitle}>Mijn Actieve Toernooien</Text>

      <FlatList
        data={tournaments}
        keyExtractor={(item, index) => item.id ?? String(index)}
        contentContainerStyle={styles.list}
        refreshing={refreshing}
        onRefresh={() => loadTournaments(true)}
        renderItem={({ item }) => {
          const isDone = item.status === "Klaar";

          return (
            <Link
              href={{ pathname: "/tournament/[id]", params: { id: String(item.id) } }}
              asChild
            >
              <Pressable style={[styles.card, isDone && styles.cardDone]}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={[styles.meta, isDone && styles.metaDone]}>
                  {item.game} · {item.status}
                </Text>
                <Text style={[styles.meta, isDone && styles.metaDone]}>
                  {item.participant_count}{" "}
                  {item.is_team ? `teams (${item.players_per_team} spelers / team)` : "spelers"}
                </Text>
                <Text style={[styles.meta, isDone && styles.metaDone]}>
                  Host: {item.host_name}
                </Text>
              </Pressable>
            </Link>
          );
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
    paddingHorizontal: 20,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 34,
    fontWeight: "700",
    color: colors.accent,
    textAlign: "center",
    marginBottom: 24,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "500",
    color: colors.text,
    marginBottom: 12,
  },
  list: {
    gap: 12,
    paddingBottom: 80,
  },
  card: {
    backgroundColor: "#081E24",
    borderWidth: 1,
    borderColor: "#193A42",
    borderRadius: 12,
    padding: 14,
  },
  cardDone: {
    backgroundColor: "#262A2C",
    borderColor: "#5A6266",
  },
  cardTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "700",
  },
  meta: {
    color: "#9DB5BA",
    fontSize: 13,
    marginTop: 4,
  },
  metaDone: {
    color: "#A8B0B3",
  },
});

export default Index;