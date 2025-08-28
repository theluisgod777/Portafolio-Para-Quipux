const theme = {
  colors: {
    primary: "#000000", // Pure black
    primaryLight: "#333333", // Dark gray
    primaryDark: "#000000", // Pure black
    secondary: "#666666", // Medium gray
    accent: "#000000", // Black accent
    accentLight: "#333333", // Dark gray accent
    background: "#ffffff", // Pure white
    backgroundAlt: "#f9f9f9", // Very light gray
    surface: "#ffffff", // Pure white
    surfaceDark: "#000000", // Pure black surface
    text: "#000000", // Pure black text
    textMuted: "#666666", // Medium gray text
    textLight: "#999999", // Light gray text
    textInverse: "#ffffff", // White text for dark surfaces
    border: "#e0e0e0", // Light gray border
    borderDark: "#000000", // Black border for emphasis
    borderLight: "#ffffff", // White border for dark surfaces
    success: "#000000",
    warning: "#666666",
    error: "#000000",
    // Dark mode colors (inverted)
    dark: {
      background: "#000000",
      backgroundAlt: "#111111",
      surface: "#222222",
      text: "#ffffff",
      textMuted: "#cccccc",
      border: "#333333",
    },
  },
  spacing: {
    xs: "0.25rem", // 4px
    sm: "0.5rem", // 8px
    md: "1rem", // 16px
    lg: "1.5rem", // 24px
    xl: "2rem", // 32px
    "2xl": "3rem", // 48px
    "3xl": "4rem", // 64px
    "4xl": "6rem", // 96px
  },
  fontSize: {
    xs: "0.75rem", // 12px
    sm: "0.875rem", // 14px
    base: "1rem", // 16px
    lg: "1.125rem", // 18px
    xl: "1.25rem", // 20px
    "2xl": "1.5rem", // 24px
    "3xl": "1.875rem", // 30px
    "4xl": "2.25rem", // 36px
    "5xl": "3rem", // 48px
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  borderRadius: {
    sm: "0.375rem", // 6px
    md: "0.5rem", // 8px
    lg: "0.75rem", // 12px
    xl: "1rem", // 16px
    "2xl": "1.5rem", // 24px
    full: "9999px",
  },
  shadows: {
    sm: "0 1px 3px 0 rgb(0 0 0 / 0.1)",
    md: "0 2px 8px 0 rgb(0 0 0 / 0.1)",
    lg: "0 4px 16px 0 rgb(0 0 0 / 0.1)",
    xl: "0 8px 32px 0 rgb(0 0 0 / 0.1)",
    border: "0 0 0 1px rgb(0 0 0 / 0.1)", // Subtle border shadow
    lightOnDark: "0 0 0 2px rgb(255 255 255 / 0.8)", // White border on dark
    darkOnLight: "0 0 0 2px rgb(0 0 0 / 0.8)", // Black border on light
    insetLight: "inset 0 0 0 2px rgb(255 255 255 / 0.9)", // Inset white border
    insetDark: "inset 0 0 0 2px rgb(0 0 0 / 0.9)", // Inset black border
  },
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
  },
  transitions: {
    fast: "150ms ease-in-out",
    normal: "300ms ease-in-out",
    slow: "500ms ease-in-out",
  },
}

export default theme
