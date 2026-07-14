import AsyncStorage from "@react-native-async-storage/async-storage";
import { Feather, FontAwesome } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as Linking from "expo-linking";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/constants/content";
import { useColors } from "@/hooks/useColors";
import { useWebInsets } from "@/hooks/useWebInsets";

const STORAGE_KEY = "scma_inquiries";

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

const EMPTY: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactScreen() {
  const colors = useColors();
  const insets = useWebInsets();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const set = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.firstName.trim()) next.firstName = "Required";
    if (!form.lastName.trim()) next.lastName = "Required";
    if (!form.email.trim()) {
      next.email = "Required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email";
    }
    if (!form.phone.trim()) next.phone = "Required";
    if (!form.message.trim()) next.message = "Required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async () => {
    if (!validate()) {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
      return;
    }
    setSaving(true);
    try {
      const existing = await AsyncStorage.getItem(STORAGE_KEY);
      const list = existing ? JSON.parse(existing) : [];
      list.push({ ...form, createdAt: new Date().toISOString() });
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      setForm(EMPTY);
      setSubmitted(true);
    } finally {
      setSaving(false);
    }
  };

  const openLink = (url: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    Linking.openURL(url);
  };

  const renderInput = (
    key: keyof FormState,
    placeholder: string,
    extra?: { keyboardType?: "email-address" | "phone-pad"; multiline?: boolean }
  ) => (
    <View style={styles.field}>
      <TextInput
        value={form[key]}
        onChangeText={(t) => set(key, t)}
        placeholder={placeholder}
        placeholderTextColor={colors.mutedForeground}
        keyboardType={extra?.keyboardType}
        multiline={extra?.multiline}
        autoCapitalize={key === "email" ? "none" : "sentences"}
        style={[
          styles.input,
          extra?.multiline && styles.inputMultiline,
          {
            backgroundColor: colors.card,
            borderColor: errors[key] ? colors.destructive : colors.border,
            color: colors.foreground,
            borderRadius: colors.radius,
          },
        ]}
      />
      {errors[key] && (
        <Text style={[styles.errorText, { color: colors.destructive }]}>
          {errors[key]}
        </Text>
      )}
    </View>
  );

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text style={[styles.headerKicker, { color: colors.secondary }]}>
          GET IN TOUCH
        </Text>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          Contact
        </Text>
      </View>
      <KeyboardAwareScrollViewCompat
        bottomOffset={20}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: insets.tabBarSpace + 24,
        }}
      >
        <Pressable
          onPress={() => openLink(`mailto:${CONTACT_EMAIL}`)}
          style={({ pressed }) => [
            styles.emailRow,
            { backgroundColor: colors.primary, borderRadius: colors.radius, opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <Feather name="mail" size={20} color={colors.primaryForeground} />
          <Text style={[styles.emailText, { color: colors.primaryForeground }]}>
            {CONTACT_EMAIL}
          </Text>
        </Pressable>

        <View style={[styles.locationRow]}>
          <Feather name="map-pin" size={16} color={colors.secondary} />
          <Text style={[styles.locationText, { color: colors.mutedForeground }]}>
            Santa Cruz, CA
          </Text>
        </View>

        {submitted ? (
          <View style={[styles.thanksCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
            <View style={[styles.thanksIcon, { backgroundColor: colors.primary }]}>
              <Feather name="check" size={28} color={colors.primaryForeground} />
            </View>
            <Text style={[styles.thanksTitle, { color: colors.foreground }]}>
              Thanks for submitting!
            </Text>
            <Text style={[styles.thanksBody, { color: colors.mutedForeground }]}>
              We received your message and will get back to you soon.
            </Text>
            <Pressable
              onPress={() => setSubmitted(false)}
              style={({ pressed }) => [
                styles.secondaryBtn,
                { borderColor: colors.primary, opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Text style={[styles.secondaryBtnText, { color: colors.primary }]}>
                Send another
              </Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.form}>
            <View style={styles.row}>
              <View style={styles.half}>{renderInput("firstName", "First name")}</View>
              <View style={styles.half}>{renderInput("lastName", "Last name")}</View>
            </View>
            {renderInput("email", "Email", { keyboardType: "email-address" })}
            {renderInput("phone", "Phone", { keyboardType: "phone-pad" })}
            {renderInput("message", "Your message", { multiline: true })}

            <Pressable
              onPress={submit}
              disabled={saving}
              style={({ pressed }) => [
                styles.submitBtn,
                {
                  backgroundColor: colors.primary,
                  borderRadius: colors.radius,
                  opacity: saving ? 0.6 : pressed ? 0.9 : 1,
                },
              ]}
            >
              <Text style={[styles.submitText, { color: colors.primaryForeground }]}>
                {saving ? "Submitting..." : "Submit"}
              </Text>
              {!saving && (
                <Feather name="send" size={18} color={colors.primaryForeground} />
              )}
            </Pressable>
          </View>
        )}

        <View style={styles.socialRow}>
          <Pressable onPress={() => openLink(SOCIAL_LINKS.facebook)} hitSlop={10}>
            <View style={[styles.socialIcon, { backgroundColor: colors.card }]}>
              <FontAwesome name="facebook" size={22} color={colors.primary} />
            </View>
          </Pressable>
          <Pressable onPress={() => openLink(SOCIAL_LINKS.twitter)} hitSlop={10}>
            <View style={[styles.socialIcon, { backgroundColor: colors.card }]}>
              <FontAwesome name="twitter" size={22} color={colors.primary} />
            </View>
          </Pressable>
          <Pressable onPress={() => openLink(SOCIAL_LINKS.linkedin)} hitSlop={10}>
            <View style={[styles.socialIcon, { backgroundColor: colors.card }]}>
              <FontAwesome name="linkedin" size={22} color={colors.primary} />
            </View>
          </Pressable>
        </View>
      </KeyboardAwareScrollViewCompat>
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
  emailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    marginTop: 4,
  },
  emailText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 14,
    marginBottom: 8,
  },
  locationText: {
    fontFamily: "Inter_500Medium",
    fontSize: 14,
  },
  form: {
    marginTop: 12,
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  half: {
    flex: 1,
  },
  field: {
    marginBottom: 14,
  },
  input: {
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontFamily: "Inter_400Regular",
    fontSize: 15,
  },
  inputMultiline: {
    minHeight: 120,
    textAlignVertical: "top",
  },
  errorText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  submitBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 16,
    marginTop: 4,
  },
  submitText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
  },
  thanksCard: {
    alignItems: "center",
    padding: 28,
    marginTop: 16,
  },
  thanksIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  thanksTitle: {
    fontFamily: "Oswald_600SemiBold",
    fontSize: 22,
    marginBottom: 8,
  },
  thanksBody: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 20,
  },
  secondaryBtn: {
    borderWidth: 1.5,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999,
  },
  secondaryBtnText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    marginTop: 28,
  },
  socialIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
});
