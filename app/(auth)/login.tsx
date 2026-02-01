import { colors } from "@/constants/Colors";
import { Button } from "@/src/components/ui";
import { useAuthStore } from "@/src/stores";
import { router } from "expo-router";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

/**
 * Login Screen - Google OAuth login
 */
export default function LoginScreen() {
  const { login } = useAuthStore();

  const handleGoogleLogin = async () => {
    // TODO: Implement actual Google OAuth with expo-auth-session
    // For now, mock login and navigate to main app
    login(
      { id: "1", email: "user@example.com", name: "Test User" },
      "mock-token",
    );
    router.replace("/(home)");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo Section */}
        <View style={styles.logoSection}>
          <View style={styles.logoPlaceholder} />
          <Text style={styles.appName}>Travel Planner</Text>
          <Text style={styles.tagline}>
            Enjoy trip with our travel planner!
          </Text>
        </View>

        {/* Login Card */}
        <View style={styles.loginCard}>
          <Button
            title="Log In with Google"
            onPress={handleGoogleLogin}
            size="lg"
          />
          <Text style={styles.terms}>
            By using Travel Planner you agree to{"\n"}
            our terms and privacy policy.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary.DEFAULT,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  logoSection: {
    alignItems: "center",
    marginBottom: 40,
  },
  logoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "white",
    marginBottom: 16,
  },
  appName: {
    fontSize: 24,
    fontWeight: "600",
    color: "white",
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.8)",
  },
  loginCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
  },
  terms: {
    marginTop: 16,
    fontSize: 12,
    color: colors.text.secondary,
    textAlign: "center",
  },
});
