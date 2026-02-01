import { colors } from "@/constants/Colors";
import { Button } from "@/src/components/ui";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

/**
 * Trip Detail Screen - Shows plan details
 */
export default function TripDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <Text style={styles.title}>Trip Plan</Text>
        <Text style={styles.subtitle}>Plan ID: {id}</Text>

        {/* Placeholder content - to be implemented */}
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>
            Trip details will be displayed here
          </Text>
        </View>

        <Button title="Download PDF" onPress={() => {}} variant="outline" />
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: colors.text.secondary,
    marginBottom: 24,
  },
  placeholder: {
    backgroundColor: colors.surface,
    padding: 24,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 24,
  },
  placeholderText: {
    color: colors.text.secondary,
  },
});
