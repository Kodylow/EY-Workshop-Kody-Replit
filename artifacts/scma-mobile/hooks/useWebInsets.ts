import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

/**
 * Combines native safe-area insets with web-only fallbacks.
 * Web needs a 67px top inset and (when no tab bar) a 34px bottom inset.
 */
export function useWebInsets() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  return {
    top: isWeb ? Math.max(insets.top, 67) : insets.top,
    bottom: isWeb ? Math.max(insets.bottom, 34) : insets.bottom,
    tabBarSpace: isWeb ? 84 : insets.bottom + 60,
  };
}
