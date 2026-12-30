import React from "react";
import { Alert, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import QRCode from "react-native-qrcode-svg";
import { useLocalSearchParams } from "expo-router";

const Profile = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  if (!id) {
    Alert.alert("Er is geen id gevonden")
  }
  const qrValue = `brackethq://tournament/${id}`;

  return (
    <SafeAreaView>
      <Text>BracketHQ</Text>
      <View style={{ backgroundColor: "#fff", padding: 16 }}>
        <QRCode value={qrValue} size={220} />
      </View>
      <Text>{qrValue}</Text>
    </SafeAreaView>
  );
};

export default Profile;