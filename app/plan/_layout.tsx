import { Stack } from "expo-router";

export default function PlanLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Let's Plan Trip",
          headerStyle: { backgroundColor: "#3B82F6" },
          headerTintColor: "#fff",
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: "Trip Plan",
          headerStyle: { backgroundColor: "#3B82F6" },
          headerTintColor: "#fff",
        }}
      />
    </Stack>
  );
}
