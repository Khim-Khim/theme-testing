import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen name="loginPin" options={{ headerShown: false }} />
      <Stack.Screen
        name="register"
        options={{ presentation: "modal", title: "Modal" }}
      />
    </Stack>
  );
}
