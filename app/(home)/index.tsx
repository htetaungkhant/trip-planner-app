import { colors } from "@/constants/Colors";
import { Button, PlaceCard, SearchInput } from "@/src/components/ui";
import { router } from "expo-router";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

/**
 * Home Screen - Main landing page with search and attractions
 */
export default function HomeScreen() {
  const handleStartPlan = () => {
    router.push("/plan");
  };

  const handleSavedPress = () => {
    router.push("/saved");
  };

  // Mock data for attractions
  const attractions = [
    { id: "1", name: "Grand Palace", city: "Bangkok", country: "Thailand" },
    { id: "2", name: "Wat Arun", city: "Bangkok", country: "Thailand" },
    { id: "3", name: "Chatuchak Market", city: "Bangkok", country: "Thailand" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, User!</Text>
          <Text style={styles.subtitle}>Where do you want to go?</Text>
        </View>
        <TouchableOpacity
          onPress={handleSavedPress}
          style={styles.headerButton}
        >
          <Text style={styles.headerButtonText}>Saved</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Input */}
        <View style={styles.searchSection}>
          <SearchInput placeholder="Search destinations..." />
        </View>

        {/* Start Plan Button */}
        <View style={styles.startPlanSection}>
          <Button title="Start Plan" onPress={handleStartPlan} size="lg" />
        </View>

        {/* Attraction Places */}
        <View style={styles.attractionsSection}>
          <Text style={styles.sectionTitle}>Attraction Places</Text>
          {attractions.map((place) => (
            <PlaceCard
              key={place.id}
              title={place.name}
              location={`${place.city}, ${place.country}`}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary.DEFAULT,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: "600",
    color: "white",
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    marginTop: 4,
  },
  headerButton: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  headerButtonText: {
    color: "white",
    fontWeight: "500",
  },
  content: {
    flex: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 24,
  },
  searchSection: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  startPlanSection: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  attractionsSection: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text.DEFAULT,
    marginBottom: 16,
  },
});
