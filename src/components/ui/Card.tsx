import { colors } from "@/constants/Colors";
import React from "react";
import { Image, StyleSheet, Text, View, ViewProps } from "react-native";

interface CardProps extends ViewProps {
  variant?: "default" | "elevated";
}

export function Card({
  children,
  variant = "default",
  style,
  ...props
}: CardProps) {
  return (
    <View
      style={[styles.base, variant === "elevated" && styles.elevated, style]}
      {...props}
    >
      {children}
    </View>
  );
}

interface PlaceCardProps {
  imageUrl?: string;
  title: string;
  location: string;
  isFavorite?: boolean;
  onPress?: () => void;
  onFavoritePress?: () => void;
}

export function PlaceCard({ imageUrl, title, location }: PlaceCardProps) {
  return (
    <Card style={styles.placeCard}>
      <View style={styles.placeCardContent}>
        {imageUrl ? (
          <Image
            source={{ uri: imageUrl }}
            style={styles.placeImage}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.placeImage, styles.placeholderImage]} />
        )}
        <View style={styles.placeInfo}>
          <Text style={styles.placeTitle} numberOfLines={2}>
            {title}
          </Text>
          <View style={styles.locationRow}>
            <Text style={styles.placeLocation}>{location}</Text>
          </View>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 12,
  },
  elevated: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  placeCard: {
    padding: 8,
    marginBottom: 12,
  },
  placeCardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  placeImage: {
    width: 80,
    height: 60,
    borderRadius: 8,
  },
  placeholderImage: {
    backgroundColor: colors.surface,
  },
  placeInfo: {
    flex: 1,
    marginLeft: 12,
  },
  placeTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: colors.text.DEFAULT,
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  placeLocation: {
    fontSize: 14,
    color: colors.text.secondary,
  },
});
