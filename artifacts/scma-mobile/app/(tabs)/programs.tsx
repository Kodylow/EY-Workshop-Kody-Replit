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

import { PROGRAMS, Program } from "@/constants/content";
import { useColors } from "@/hooks/useColors";
import { useWebInsets } from "@/hooks/useWebInsets";

function ProgramCard({ program }: { program: Program }) {
  const colors = useColors();
  const router = useRouter();

  const open = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push(`/program/${program.id}`);
  };

  return (
    <Pressable
      onPress={open}
      style={({ pressed }) => [
        styles.card,
        { borderRadius: colors.radius, opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] },
      ]}
    >
      <ImageBackground
        source={program.image}
        style={styles.cardImage}
        imageStyle={{ borderRadius: colors.radius }}
      >
        <LinearGradient
          colors={["rgba(22,43,111,0.15)", "rgba(22,43,111,0.92)"]}
          style={[StyleSheet.absoluteFill, { borderRadius: colors.radius }]}
        />
        <View style={styles.cardContent}>
          <Text style={styles.cardSubtitle}>{program.subtitle.toUpperCase()}</Text>
          <Text style={styles.cardTitle} numberOfLines={2}>
            {program.title}
          </Text>
          <Text style={styles.cardDesc} numberOfLines={2}>
            {program.description}
          </Text>
          <View style={styles.cardFooter}>
            <Text style={styles.cardMore}>View details</Text>
            <Feather name="arrow-right" size={16} color="#ffffff" />
          </View>
        </View>
      </ImageBackground>
    </Pressable>
  );
}

export default function ProgramsScreen() {
  const colors = useColors();
  const insets = useWebInsets();

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          { paddingTop: insets.top + 16, backgroundColor: colors.background },
        ]}
      >
        <Text style={[styles.headerKicker, { color: colors.secondary }]}>
          FIND YOUR CLASS
        </Text>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          Programs
        </Text>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: insets.tabBarSpace + 24,
        }}
      >
        {PROGRAMS.map((program) => (
          <ProgramCard key={program.id} program={program} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  headerKicker: {
    fontFamily: "Oswald_500Medium",
    fontSize: 13,
    letterSpacing: 2,
  },
  headerTitle: {
    fontFamily: "Oswald_600SemiBold",
    fontSize: 32,
  },
  card: {
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  cardImage: {
    height: 260,
    justifyContent: "flex-end",
  },
  cardContent: {
    padding: 20,
  },
  cardSubtitle: {
    color: "#ffffff",
    fontFamily: "Oswald_500Medium",
    fontSize: 12,
    letterSpacing: 1.5,
    opacity: 0.9,
    marginBottom: 6,
  },
  cardTitle: {
    color: "#ffffff",
    fontFamily: "Oswald_600SemiBold",
    fontSize: 24,
    lineHeight: 28,
    marginBottom: 8,
  },
  cardDesc: {
    color: "#ffffff",
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 19,
    opacity: 0.85,
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 14,
  },
  cardMore: {
    color: "#ffffff",
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
  },
});
