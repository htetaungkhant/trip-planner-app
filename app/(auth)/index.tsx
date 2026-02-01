import { colors } from "@/constants/Colors";
import { router } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";

/**
 * Splash Screen - Shows app logo and redirects to login
 */
export default function SplashScreen() {
  useEffect(() => {
    // Auto-navigate to login after a brief delay
    const timer = setTimeout(() => {
      router.replace("/(auth)/login");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        {/* Placeholder for logo - replace with actual logo */}
        <View style={styles.logoPlaceholder} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary.DEFAULT,
    alignItems: "center",
    justifyContent: "center",
  },
  logoContainer: {
    alignItems: "center",
  },
  logoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "white",
  },
});
