import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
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

import { ABOUT_IMAGE, HERO_IMAGE } from "@/constants/content";
import { useColors } from "@/hooks/useColors";
import { useWebInsets } from "@/hooks/useWebInsets";

const ABOUT_TEXT =
  "At Santa Cruz martial arts academy we believe that in order to excel at anything in life, you should possess solid values and a strong character that develop the dedication needed to achieve your goals. Our exceptional team of instructors are here to inspire you to be your very best. Joining us will give you the all-important inner strength to navigate our complex world with confidence and drive.";

interface QuickLink {
  label: string;
  icon: keyof typeof Feather.glyphMap;
  route: "/programs" | "/contact";
}

const QUICK_LINKS: QuickLink[] = [
  { label: "Programs", icon: "award", route: "/programs" },
  { label: "Schedule", icon: "calendar", route: "/contact" },
  { label: "Contact", icon: "mail", route: "/contact" },
];

export default function HomeScreen() {
  const colors = useColors();
  const insets = useWebInsets();
  const router = useRouter();

  const go = (route: QuickLink["route"]) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push(route);
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.tabBarSpace + 24 }}
      >
        <ImageBackground source={HERO_IMAGE} style={styles.hero}>
          <LinearGradient
            colors={["rgba(22,43,111,0.55)", "rgba(22,43,111,0.9)"]}
            style={StyleSheet.absoluteFill}
          />
          <View style={[styles.heroContent, { paddingTop: insets.top + 40 }]}>
            <Text style={styles.heroKicker}>SANTA CRUZ MARTIAL ARTS</Text>
            <Text style={styles.heroTitle}>Discover a New,{"\n"}Stronger You</Text>
            <Text style={styles.heroSubtitle}>Be Your Best Self</Text>
            <Pressable
              onPress={() => go("/programs")}
              style={({ pressed }) => [
                styles.heroCta,
                { backgroundColor: colors.background, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Text style={[styles.heroCtaText, { color: colors.primary }]}>
                Explore Programs
              </Text>
              <Feather name="arrow-right" size={18} color={colors.primary} />
            </Pressable>
          </View>
        </ImageBackground>

        <View style={styles.quickRow}>
          {QUICK_LINKS.map((link) => (
            <Pressable
              key={link.label}
              onPress={() => go(link.route)}
              style={({ pressed }) => [
                styles.quickCard,
                {
                  backgroundColor: colors.card,
                  borderRadius: colors.radius,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <View style={[styles.quickIcon, { backgroundColor: colors.primary }]}>
                <Feather name={link.icon} size={20} color={colors.primaryForeground} />
              </View>
              <Text style={[styles.quickLabel, { color: colors.foreground }]}>
                {link.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.aboutSection}>
          <Text style={[styles.sectionKicker, { color: colors.secondary }]}>
            ABOUT US
          </Text>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Mental and Physical Strength
          </Text>
          <ImageBackground
            source={ABOUT_IMAGE}
            style={styles.aboutImage}
            imageStyle={{ borderRadius: colors.radius }}
          />
          <Text style={[styles.aboutBody, { color: colors.mutedForeground }]}>
            {ABOUT_TEXT}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  hero: {
    minHeight: 460,
    justifyContent: "flex-end",
  },
  heroContent: {
    padding: 24,
    paddingBottom: 40,
  },
  heroKicker: {
    color: "#ffffff",
    fontFamily: "Oswald_500Medium",
    fontSize: 13,
    letterSpacing: 2,
    marginBottom: 12,
    opacity: 0.9,
  },
  heroTitle: {
    color: "#ffffff",
    fontFamily: "Oswald_600SemiBold",
    fontSize: 44,
    lineHeight: 48,
  },
  heroSubtitle: {
    color: "#ffffff",
    fontFamily: "Inter_500Medium",
    fontSize: 18,
    marginTop: 12,
    opacity: 0.95,
  },
  heroCta: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 999,
    marginTop: 24,
  },
  heroCtaText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
  },
  quickRow: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    marginTop: -32,
  },
  quickCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 18,
    gap: 10,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  quickIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  quickLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
  },
  aboutSection: {
    padding: 24,
    paddingTop: 36,
  },
  sectionKicker: {
    fontFamily: "Oswald_500Medium",
    fontSize: 13,
    letterSpacing: 2,
    marginBottom: 6,
  },
  sectionTitle: {
    fontFamily: "Oswald_600SemiBold",
    fontSize: 30,
    lineHeight: 34,
    marginBottom: 18,
  },
  aboutImage: {
    height: 220,
    marginBottom: 18,
  },
  aboutBody: {
    fontFamily: "Inter_400Regular",
    fontSize: 15,
    lineHeight: 24,
  },
});
