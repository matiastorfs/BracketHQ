import { Stack } from "expo-router";
import AuthProvider from "../context/AuthContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          headerShown: true,
          headerTitle: "",
          headerBackTitle: "",
          headerBackButtonDisplayMode: "minimal",
        }}
      >
        <Stack.Screen name="login/index" />
        <Stack.Screen name="register/index" />
      </Stack>
    </AuthProvider>
  );
}