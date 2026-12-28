import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Constants from "expo-constants";
import { colors } from "../../stylingcolors";
import { SafeAreaView } from "react-native-safe-area-context";
import NotLoggedIn from "../../notLoggedInPage";

const Profile = () => {
  
    //Tijdelijk ----------------------------
  const isLoggedIn = false;

  if (!isLoggedIn) {
    return <NotLoggedIn />;
  }
  //Tijdelijk ----------------------------
  
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Profiel</Text>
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
  title: {
    fontSize: 34,
    fontWeight: "700",
    color: colors.accent,
    textAlign: "center",
    marginBottom: 24,
  }
});

export default Profile;