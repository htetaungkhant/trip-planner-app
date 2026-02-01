import { colors } from "@/constants/Colors";
import { Button, Input } from "@/src/components/ui";
import { usePlanStore } from "@/src/stores";
import { router } from "expo-router";
import { useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

/**
 * Start Planning Screen - Trip configuration
 */
export default function StartPlanScreen() {
  const { updateCurrentPlan } = usePlanStore();
  const [departureCity, setDepartureCity] = useState("");
  const [budget, setBudget] = useState("");

  const handleStartPlanning = () => {
    updateCurrentPlan({
      departureCity,
      budget: budget ? parseFloat(budget) : undefined,
    });
    // Navigate to trip detail or next step
    router.push("/plan/new");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <Text style={styles.title}>Plan Your Trip</Text>

        <Input
          label="Departure City"
          placeholder="Enter your departure city"
          value={departureCity}
          onChangeText={setDepartureCity}
        />

        <Input
          label="Budget (THB)"
          placeholder="Enter your budget"
          value={budget}
          onChangeText={setBudget}
          keyboardType="numeric"
        />

        <View style={styles.buttonContainer}>
          <Button
            title="Start Planning"
            onPress={handleStartPlanning}
            size="lg"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: colors.text.DEFAULT,
    marginBottom: 24,
  },
  buttonContainer: {
    marginTop: 24,
  },
});
