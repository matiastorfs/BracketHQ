import { Stack } from "expo-router";

export default function AddProjectLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="participants" />
    </Stack>
  );
}