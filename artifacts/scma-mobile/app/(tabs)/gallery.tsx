import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Dimensions,
  ImageSourcePropType,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { GALLERY_IMAGES } from "@/constants/content";
import { useColors } from "@/hooks/useColors";
import { useWebInsets } from "@/hooks/useWebInsets";

const { width } = Dimensions.get("window");
const GAP = 12;
const COL_WIDTH = (width - 20 * 2 - GAP) / 2;

export default function GalleryScreen() {
  const colors = useColors();
  const insets = useWebInsets();
  const [selected, setSelected] = useState<number | null>(null);

  const open = (index: number) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setSelected(index);
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text style={[styles.headerKicker, { color: colors.secondary }]}>
          OUR ACADEMY
        </Text>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          Gallery
        </Text>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: insets.tabBarSpace + 24,
        }}
      >
        <View style={styles.grid}>
          {GALLERY_IMAGES.map((img: ImageSourcePropType, index: number) => (
            <Pressable
              key={index}
              onPress={() => open(index)}
              style={({ pressed }) => [
                styles.tile,
                { borderRadius: colors.radius, opacity: pressed ? 0.8 : 1 },
              ]}
            >
              <Image
                source={img}
                style={styles.tileImage}
                contentFit="cover"
                transition={200}
              />
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <Modal
        visible={selected !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelected(null)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable
            onPress={() => setSelected(null)}
            style={[styles.closeButton, { top: insets.top + 12 }]}
            hitSlop={12}
          >
            <Feather name="x" size={28} color="#ffffff" />
          </Pressable>
          {selected !== null && (
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              contentOffset={{ x: selected * width, y: 0 }}
              style={StyleSheet.absoluteFill}
            >
              {GALLERY_IMAGES.map((img, i) => (
                <View key={i} style={[styles.slide, { width }]}>
                  <Image
                    source={img}
                    style={styles.fullImage}
                    contentFit="contain"
                  />
                </View>
              ))}
            </ScrollView>
          )}
        </View>
      </Modal>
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
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: GAP,
  },
  tile: {
    width: COL_WIDTH,
    height: COL_WIDTH * 1.2,
    overflow: "hidden",
  },
  tileImage: {
    width: "100%",
    height: "100%",
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.95)",
    justifyContent: "center",
  },
  closeButton: {
    position: "absolute",
    right: 20,
    zIndex: 10,
  },
  slide: {
    justifyContent: "center",
    alignItems: "center",
  },
  fullImage: {
    width: "100%",
    height: "80%",
  },
});
