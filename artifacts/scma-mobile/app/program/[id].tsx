import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Linking from "expo-linking";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  ImageBackground,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { CONTACT_EMAIL, PROGRAMS } from "@/constants/content";
import { useColors } from "@/hooks/useColors";
import { useWebInsets } from "@/hooks/useWebInsets";

export default function ProgramDetailScreen() {
  const colors = useColors();
  const insets = useWebInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const program = PROGRAMS.find((p) => p.id === id);

  if (!program) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.background }]}>
        <Feather name="alert-circle" size={40} color={colors.mutedForeground} />
        <Text style={[styles.notFoundText, { color: colors.foreground }]}>
          Program not found
        </Text>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.backCta,
            { backgroundColor: colors.primary, opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <Text style={[styles.backCtaText, { color: colors.primaryForeground }]}>
            Go back
          </Text>
        </Pressable>
      </View>
    );
  }

  const book = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    Linking.openURL(
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        `Booking inquiry: ${program.title}`
      )}`
    );
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      >
        <ImageBackground source={program.image} style={styles.hero}>
          <LinearGradient
            colors={["rgba(22,43,111,0.4)", "rgba(22,43,111,0.95)"]}
            style={StyleSheet.absoluteFill}
          />
          <Pressable
            onPress={() => router.back()}
            style={[styles.backButton, { top: insets.top + 12 }]}
            hitSlop={12}
          >
            <Feather name="arrow-left" size={24} color="#ffffff" />
          </Pressable>
          <View style={styles.heroContent}>
            <Text style={styles.heroSubtitle}>{program.subtitle.toUpperCase()}</Text>
            <Text style={styles.heroTitle}>{program.title}</Text>
          </View>
        </ImageBackground>

        <View style={styles.body}>
          <Text style={[styles.description, { color: colors.foreground }]}>
            {program.description}
          </Text>
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            paddingBottom: insets.bottom + 16,
            backgroundColor: colors.background,
            borderTopColor: colors.border,
          },
        ]}
      >
        <Pressable
          onPress={book}
          style={({ pressed }) => [
            styles.bookBtn,
            {
              backgroundColor: colors.primary,
              borderRadius: colors.radius,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
        >
          <Feather name="calendar" size={18} color={colors.primaryForeground} />
          <Text style={[styles.bookText, { color: colors.primaryForeground }]}>
            Book this class
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  hero: {
    height: 360,
    justifyContent: "flex-end",
  },
  backButton: {
    position: "absolute",
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.3)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroContent: {
    padding: 24,
  },
  heroSubtitle: {
    color: "#ffffff",
    fontFamily: "Oswald_500Medium",
    fontSize: 13,
    letterSpacing: 1.5,
    opacity: 0.9,
    marginBottom: 8,
  },
  heroTitle: {
    color: "#ffffff",
    fontFamily: "Oswald_600SemiBold",
    fontSize: 32,
    lineHeight: 36,
  },
  body: {
    padding: 24,
  },
  description: {
    fontFamily: "Inter_400Regular",
    fontSize: 16,
    lineHeight: 26,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  bookBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 16,
  },
  bookText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
  },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    padding: 24,
  },
  notFoundText: {
    fontFamily: "Oswald_600SemiBold",
    fontSize: 20,
  },
  backCta: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999,
  },
  backCtaText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
  },
});
