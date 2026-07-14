/**
 * Semantic design tokens synced from the SCMA web clone
 * (artifacts/scma-clone/src/index.css).
 */

const colors = {
  light: {
    // Legacy aliases (kept for backward compatibility)
    text: "#2b2b2b",
    tint: "#162b6f",

    // Core surfaces
    background: "#ffffff",
    foreground: "#2b2b2b",

    // Cards / elevated surfaces
    card: "#f8f7f9",
    cardForeground: "#2b2b2b",

    // Primary action color (buttons, links, active states) — brand navy
    primary: "#162b6f",
    primaryForeground: "#ffffff",

    // Secondary / less-emphasis interactive surfaces — nav blue
    secondary: "#4d5fa1",
    secondaryForeground: "#ffffff",

    // Muted / subdued elements (dividers, timestamps, placeholders)
    muted: "#f8f7f9",
    mutedForeground: "#8c8c8c",

    // Accent highlights (badges, selected items, focus rings)
    accent: "#3c4f8f",
    accentForeground: "#ffffff",

    // Destructive actions (delete, error states)
    destructive: "#ef4444",
    destructiveForeground: "#ffffff",

    // Borders and input outlines
    border: "#e5e5e5",
    input: "#e5e5e5",
  },

  // Border radius (in px). The web site uses square corners; keep a modest
  // radius for mobile-native feel.
  radius: 12,
};

export default colors;
