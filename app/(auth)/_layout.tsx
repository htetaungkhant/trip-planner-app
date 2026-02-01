import { useAuthStore } from "@/src/stores";
import { Redirect, Stack } from "expo-router";

export default function AuthLayout() {
  const { isAuthenticated, isLoading } = useAuthStore();

  // If still loading, show nothing (splash is handled by expo-splash-screen)
  if (isLoading) {
    return null;
  }

  // If already authenticated, redirect to main app
  if (isAuthenticated) {
    return <Redirect href="/(home)" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="login" />
    </Stack>
  );
}
