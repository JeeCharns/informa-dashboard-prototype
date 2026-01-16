/**
 * Informa Design System Tokens
 * Auto-generated from design system specification
 */

// =============================================================================
// PRIMITIVE COLORS
// =============================================================================

export const primitiveColors = {
  // Slate
  slate: {
    950: "#070a11",
    900: "#0e1524",
    850: "#192433",
    800: "#223044",
    750: "#303c4e",
    700: "#3a485e",
    600: "#536278",
    500: "#6e7990",
    400: "#8995a8",
    300: "#a6afbe",
    200: "#c3c9d4",
    150: "#cfd6e1",
    100: "#dfe4eb",
    75: "#e6eaee",
    50: "#eff2f4",
    30: "#f5f5f8",
    white: "#ffffff",
  },

  // Sky
  sky: {
    950: "#000f1a",
    900: "#001e33",
    800: "#003c66",
    700: "#005999",
    600: "#007ac2",
    500: "#009ff5",
    400: "#33bbff",
    300: "#66ccff",
    200: "#99ddff",
    100: "#cceeff",
    50: "#e5f6ff",
    30: "#f2fbff",
  },

  // Mint
  mint: {
    950: "#02322a",
    900: "#004639",
    800: "#01584e",
    700: "#00786d",
    600: "#049992",
    500: "#05aa9f",
    400: "#00c0b5",
    300: "#32d5c6",
    200: "#84eadc",
    100: "#c9fbeb",
    50: "#ebfaf7",
    30: "#f7fdfc",
  },

  // Coral
  coral: {
    950: "#53011e",
    900: "#6d022d",
    800: "#8f0435",
    700: "#bf1a4e",
    600: "#da3662",
    500: "#ff527b",
    400: "#fd7291",
    300: "#ff92aa",
    200: "#ffb1c1",
    100: "#fedadd",
    50: "#feeaed",
    30: "#fff5f7",
  },

  // Indigo
  indigo: {
    950: "#02172c",
    900: "#001933",
    850: "#00204c",
    800: "#002b66",
    750: "#063178",
    700: "#083c91",
    625: "#0949b2",
    600: "#0a51c2",
    500: "#1a6fe5",
    400: "#3d90f5",
    300: "#66b2ff",
    200: "#99ccff",
    100: "#cce5ff",
    50: "#e5f2ff",
    30: "#f2f9ff",
  },

  // Lavender
  lavender: {
    950: "#29044c",
    900: "#3b1264",
    800: "#4b167e",
    700: "#631da5",
    600: "#7b1dcd",
    500: "#9d49ff",
    400: "#ae6efe",
    300: "#c08cfe",
    200: "#d6b0fd",
    100: "#e2d0fe",
    50: "#efeffb",
    30: "#f6f6fc",
  },

  // Saffron
  saffron: {
    950: "#7c3818",
    900: "#95461e",
    800: "#af5223",
    700: "#c3691d",
    600: "#d17f12",
    500: "#e09608",
    400: "#ecae00",
    300: "#f0cb37",
    200: "#f3e668",
    100: "#f9f39e",
    50: "#fff9cb",
    30: "#fffdf0",
  },

  // Grey
  grey: {
    950: "#0c0c0c",
    900: "#191919",
    800: "#333333",
    750: "#3f3f3f",
    700: "#4c4c4c",
    600: "#666666",
    500: "#7f7f7f",
    400: "#999999",
    300: "#b2b2b2",
    200: "#cccccc",
    100: "#e5e5e5",
    50: "#f2f2f2",
    30: "#f7f7f7",
    white: "#ffffff",
  },

  // Black Opacity
  blackOpacity: {
    90: "#030407e5",
    80: "#030407cc",
    70: "#030407b2",
    60: "#03040799",
    50: "#0304077f",
    40: "#03040766",
    30: "#0304074c",
    20: "#03040733",
    10: "#03040719",
    5: "#0304070c",
  },

  // White Opacity
  whiteOpacity: {
    90: "#ffffffe5",
    80: "#ffffffcc",
    70: "#ffffffb2",
    60: "#ffffff99",
    50: "#ffffff7f",
    40: "#ffffff66",
    30: "#ffffff4c",
    20: "#ffffff33",
    10: "#ffffff19",
    5: "#ffffff0c",
  },
} as const;

// =============================================================================
// ALIAS TOKENS (Semantic Colors)
// =============================================================================

export const aliasTokens = {
  // Primary (Indigo)
  primary: {
    950: "#02172c",
    900: "#001933",
    850: "#00204c",
    800: "#002b66",
    750: "#0949b2",
    700: "#0949b2",
    600: "#0a51c2",
    500: "#1a6fe5",
    400: "#3d90f5",
    300: "#66b2ff",
    200: "#99ccff",
    100: "#cce5ff",
    50: "#e5f2ff",
    25: "#f2f9ff",
  },

  // Error (Coral)
  error: {
    950: "#53011e",
    900: "#6d022d",
    800: "#8f0435",
    700: "#bf1a4e",
    600: "#da3662",
    500: "#ff527b",
    400: "#fd7291",
    300: "#ff92aa",
    200: "#ffb1c1",
    100: "#fedadd",
    50: "#feeaed",
    25: "#fff5f7",
  },

  // Success (Mint)
  success: {
    950: "#02322a",
    900: "#004639",
    800: "#01584e",
    700: "#00786d",
    600: "#049992",
    500: "#05aa9f",
    400: "#00c0b5",
    300: "#32d5c6",
    200: "#84eadc",
    100: "#c9fbeb",
    50: "#ebfaf7",
    25: "#f7fdfc",
  },

  // Warning (Saffron)
  warning: {
    950: "#7c3818",
    900: "#95461e",
    800: "#af5223",
    700: "#c3691d",
    600: "#d17f12",
    500: "#e09608",
    400: "#ecae00",
    300: "#f0cb37",
    200: "#f3e668",
    100: "#f9f39e",
    50: "#fff9cb",
    25: "#fffdf0",
  },

  // Information (Indigo)
  information: {
    950: "#02172c",
    900: "#001933",
    800: "#002b66",
    700: "#0949b2",
    600: "#0a51c2",
    500: "#1a6fe5",
    400: "#3d90f5",
    300: "#66b2ff",
    200: "#99ccff",
    100: "#cce5ff",
    50: "#e5f2ff",
    25: "#f2f9ff",
  },

  // Neutral (Slate)
  neutral: {
    950: "#070a11",
    900: "#0e1524",
    850: "#192433",
    800: "#223044",
    750: "#303c4e",
    700: "#3a485e",
    600: "#536278",
    500: "#6e7990",
    400: "#8995a8",
    300: "#a6afbe",
    200: "#c3c9d4",
    150: "#cfd6e1",
    100: "#dfe4eb",
    75: "#e6eaee",
    50: "#eff2f4",
    25: "#f5f5f8",
  },

  // Foundations
  foundations: {
    black: "#070a11",
    white: "#ffffff",
  },
} as const;

// =============================================================================
// MAPPED TOKENS (Contextual Usage)
// =============================================================================

export const mappedTokens = {
  // Text on Light Background
  textOnLight: {
    heading: "#0e1524",
    bodyPrimary: "#223044",
    bodySecondary: "#536278",
    caption: "#6e7990",
    placeholder: "#8995a8",
  },

  // Text on Colour/Dark Background
  textOnColour: {
    heading: "#ffffff",
    bodyPrimary: "#ffffffe5",
    bodySecondary: "#ffffffb2",
    caption: "#ffffff7f",
    placeholder: "#ffffff66",
  },

  // Text Semantic
  textPrimary: {
    onLight: "#0a51c2",
    onColour: "#99ccff",
  },
  textInformation: {
    onLight: "#0a51c2",
    onColour: "#3d90f5",
  },
  textSuccess: {
    default: "#049992",
    onColour: "#84eadc",
  },
  textError: {
    default: "#da3662",
    onColour: "#ffb1c1",
  },
  textButtons: {
    default: "#002b66",
    onColour: "#3d90f5",
  },

  // Icons on Light Background
  iconOnLight: {
    heading: "#070a11",
    bodyPrimary: "#223044",
    bodySecondary: "#536278",
    caption: "#536278",
    placeholder: "#6e7990",
  },

  // Icons on Colour/Dark Background
  iconOnColour: {
    heading: "#ffffff",
    bodyPrimary: "#ffffff",
    bodySecondary: "#c3c9d4",
    caption: "#a6afbe",
    placeholder: "#8995a8",
  },

  // Icon Semantic
  iconPrimary: {
    onLight: "#0949b2",
    onColour: "#3d90f5",
  },
  iconInformation: {
    onLight: "#0949b2",
    onColour: "#3d90f5",
  },

  // Surfaces
  surface: {
    primaryDefault: "#0949b2",
    secondaryDefault: "#cce5ff",
    secondaryLighter: "#e5f2ff",
    secondaryLightest: "#f2f9ff",
    pageLightPrimary: "#ffffff",
    pageLightSecondary: "#f5f5f8",
    cardPrimary: "#ffffff",
    cardSecondary: "#e6eaee",
    successPrimary: "#c9fbeb",
    successSecondary: "#ebfaf7",
    errorPrimary: "#fedadd",
    errorSecondary: "#feeaed",
  },

  // Surface Menu Dark
  surfaceMenuDark: {
    default: "#00204c",
    darker: "#001933",
    darkest: "#02172c",
    lighter: "#002b66",
    lightest: "#0949b2",
    neutralLightest: "#303c4e",
    neutralLighter: "#223044",
    neutralDefault: "#192433",
    neutralDarker: "#0e1524",
    neutralDarkest: "#070a11",
  },

  // Surface Page Dark
  surfacePageDark: {
    base: "#192433",
    darker: "#0e1524",
    darkest: "#070a11",
    lighter: "#223044",
    lightest: "#303c4e",
  },

  // Lines/Borders - Default
  lineDefault: {
    lightest: "#0304070c",
    lighter: "#03040719",
    base: "#03040733",
    darker: "#0304074c",
    darkest: "#03040766",
  },

  // Lines/Borders - Brand
  lineBrand: {
    lightest: "#66b2ff",
    lighter: "#3d90f5",
    base: "#1a6fe5",
    darker: "#0a51c2",
    darkest: "#0949b2",
  },

  // Lines/Borders - Error
  lineError: {
    lightest: "#feeaed",
    lighter: "#fedadd",
    base: "#ffb1c1",
    darker: "#ff92aa",
    darkest: "#fd7291",
  },

  // Lines/Borders - Success
  lineSuccess: {
    lightest: "#ebfaf7",
    lighter: "#c9fbeb",
    base: "#84eadc",
    darker: "#32d5c6",
    darkest: "#00c0b5",
  },

  // Lines/Borders - Warning
  lineWarning: {
    lightest: "#fff9cb",
    lighter: "#f9f39e",
    base: "#f3e668",
    darker: "#f0cb37",
    darkest: "#ecae00",
  },
} as const;

// =============================================================================
// TYPOGRAPHY
// =============================================================================

export const typography = {
  fontFamily: {
    primary: "Aleo",
    secondary: "Noto Sans",
  },

  fontWeight: {
    light: 300,
    regular: 400,
    medium: 500,
    semiBold: 600,
    bold: 700,
  },

  // Desktop font sizes (in px)
  desktop: {
    display: {
      xxl: 48,
      xl: 40,
      lg: 32,
      md: 24,
      sm: 20,
      xs: 16,
    },
    heading: {
      xxl: 48,
      xl: 40,
      lg: 32,
      md: 24,
      sm: 20,
      xs: 16,
    },
    body: {
      xxl: 28,
      xl: 24,
      lg: 20,
      md: 16,
      sm: 14,
      xs: 12,
      xxs: 11,
    },
  },

  // Mobile font sizes (in px)
  mobile: {
    display: {
      xxl: 44,
      xl: 36,
      lg: 28,
      md: 20,
      sm: 16,
      xs: 14,
    },
    heading: {
      xxl: 44,
      xl: 36,
      lg: 28,
      md: 20,
      sm: 16,
      xs: 14,
    },
    body: {
      xxl: 28,
      xl: 24,
      lg: 20,
      md: 16,
      sm: 14,
      xs: 12,
      xxs: 11,
    },
  },
} as const;

// =============================================================================
// SPACING
// =============================================================================

export const spacing = {
  // Desktop spacing (in px)
  desktop: {
    padding: {
      none: 0,
      xxxs: 4,
      xxs: 8,
      xs: 12,
      sm: 16,
      md: 20,
      lg: 24,
      xl: 32,
      xxl: 48,
    },
    gap: {
      none: 0,
      xxxs: 4,
      xxs: 8,
      xs: 16,
      sm: 20,
      md: 24,
      lg: 32,
      xl: 48,
      xxl: 64,
      xxxl: 72,
    },
  },

  // Mobile spacing (in px)
  mobile: {
    padding: {
      none: 0,
      xxxs: 4,
      xxs: 8,
      xs: 12,
      sm: 14,
      md: 16,
      lg: 20,
      xl: 28,
      xxl: 40,
    },
    gap: {
      none: 0,
      xxxs: 4,
      xxs: 8,
      xs: 16,
      sm: 20,
      md: 24,
      lg: 36,
      xl: 40,
      xxl: 56,
      xxxl: 64,
    },
  },
} as const;

// =============================================================================
// BORDER & CORNER RADIUS
// =============================================================================

export const borders = {
  width: {
    none: 0,
    xs: 1,
    sm: 2,
    md: 4,
    lg: 8,
  },
  radius: {
    none: 0,
    xs: 2,
    sm: 4,
    md: 6,
    lg: 8,
    xl: 12,
    round: 512,
  },
} as const;

// =============================================================================
// SCALE VALUES (Raw spacing scale in px)
// =============================================================================

export const scale = {
  0: 0,
  1: 1,
  2: 2,
  4: 4,
  6: 6,
  8: 8,
  10: 10,
  11: 11,
  12: 12,
  14: 14,
  16: 16,
  20: 20,
  24: 24,
  28: 28,
  32: 32,
  36: 36,
  40: 40,
  44: 44,
  48: 48,
  52: 52,
  56: 56,
  64: 64,
  72: 72,
  96: 96,
  128: 128,
  256: 256,
  512: 512,
} as const;
