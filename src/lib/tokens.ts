import type { Brand } from "./brand";

interface BrandTokenSet {
  background: string;
  foreground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  accent: string;
  accentForeground: string;
  muted: string;
  mutedForeground: string;
  border: string;
  input: string;
  ring: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  destructive: string;
  destructiveForeground: string;
  sidebarBackground: string;
  sidebarForeground: string;
  sidebarPrimary: string;
  sidebarPrimaryForeground: string;
  sidebarAccent: string;
  sidebarAccentForeground: string;
  sidebarBorder: string;
  sidebarRing: string;
}

function deriveLightColors(colors: Brand["colors"]): BrandTokenSet {
  const lightBackground = colors.background;
  const lightForeground = colors.foreground;
  const lightAccent = colors.accent;

  return {
    background: lightBackground,
    foreground: lightForeground,
    primary: colors.primary,
    primaryForeground: lightBackground,
    secondary: colors.secondary,
    secondaryForeground: "#1a1a1a",
    accent: lightAccent,
    accentForeground: "#0a0a0a",
    muted: "#eeeee6",
    mutedForeground: "#3e3e36",
    border: "#d8d8cf",
    input: "#d8d8cf",
    ring: lightAccent,
    card: "#fff8ec",
    cardForeground: "#111111",
    popover: "#fff8ec",
    popoverForeground: "#111111",
    destructive: "#d64545",
    destructiveForeground: "#ffffff",
    sidebarBackground: "#fff8ec",
    sidebarForeground: "#111111",
    sidebarPrimary: lightAccent,
    sidebarPrimaryForeground: "#111111",
    sidebarAccent: colors.secondary,
    sidebarAccentForeground: "#1a1a1a",
    sidebarBorder: "#d4d4d4",
    sidebarRing: lightAccent,
  };
}

function deriveDarkColors(colors: Brand["colors"]): BrandTokenSet {
  const darkAccent = colors.accent;

  return {
    background: "#0d0d0f",
    foreground: "#f4f5ea",
    primary: "#f4f5ea",
    primaryForeground: "#0d0d0f",
    secondary: "#191b20",
    secondaryForeground: "#f4f5ea",
    accent: darkAccent,
    accentForeground: "#0d0d0f",
    muted: "#1b1d23",
    mutedForeground: "#c6c7bd",
    border: "#272b32",
    input: "#272b32",
    ring: darkAccent,
    card: "#14151b",
    cardForeground: "#f4f5ea",
    popover: "#14151b",
    popoverForeground: "#f4f5ea",
    destructive: "#ef4444",
    destructiveForeground: "#ffffff",
    sidebarBackground: "#14151b",
    sidebarForeground: "#f4f5ea",
    sidebarPrimary: darkAccent,
    sidebarPrimaryForeground: "#0d0d0f",
    sidebarAccent: "#1b1d23",
    sidebarAccentForeground: "#f4f5ea",
    sidebarBorder: "#272b32",
    sidebarRing: darkAccent,
  };
}

export function generateCSSVars(brand: Brand): string {
  const { colors } = brand;
  const light = deriveLightColors(colors);
  const dark = deriveDarkColors(colors);

  return `
:root {
  --brand-primary: ${colors.primary};
  --brand-secondary: ${colors.secondary};
  --brand-accent: ${colors.accent};
  --brand-background: ${colors.background};
  --brand-foreground: ${colors.foreground};

  --background: ${light.background};
  --foreground: ${light.foreground};
  --primary: ${light.primary};
  --primary-foreground: ${light.primaryForeground};
  --secondary: ${light.secondary};
  --secondary-foreground: ${light.secondaryForeground};
  --muted: ${light.muted};
  --muted-foreground: ${light.mutedForeground};
  --accent: ${light.accent};
  --accent-foreground: ${light.accentForeground};
  --border: ${light.border};
  --input: ${light.input};
  --ring: ${light.ring};
  --card: ${light.card};
  --card-foreground: ${light.cardForeground};
  --popover: ${light.popover};
  --popover-foreground: ${light.popoverForeground};
  --destructive: ${light.destructive};
  --destructive-foreground: ${light.destructiveForeground};
  --sidebar-background: ${light.sidebarBackground};
  --sidebar-foreground: ${light.sidebarForeground};
  --sidebar-primary: ${light.sidebarPrimary};
  --sidebar-primary-foreground: ${light.sidebarPrimaryForeground};
  --sidebar-accent: ${light.sidebarAccent};
  --sidebar-accent-foreground: ${light.sidebarAccentForeground};
  --sidebar-border: ${light.sidebarBorder};
  --sidebar-ring: ${light.sidebarRing};

  --color-background: ${light.background};
  --color-foreground: ${light.foreground};
  --color-primary: ${light.primary};
  --color-primary-foreground: ${light.primaryForeground};
  --color-secondary: ${light.secondary};
  --color-secondary-foreground: ${light.secondaryForeground};
  --color-accent: ${light.accent};
  --color-accent-foreground: ${light.accentForeground};
  --color-muted: ${light.muted};
  --color-muted-foreground: ${light.mutedForeground};
  --color-border: ${light.border};
  --color-input: ${light.input};
  --color-ring: ${light.ring};
  --color-card: ${light.card};
  --color-card-foreground: ${light.cardForeground};
  --color-popover: ${light.popover};
  --color-popover-foreground: ${light.popoverForeground};
  --color-destructive: ${light.destructive};
  --color-destructive-foreground: ${light.destructiveForeground};
  --color-sidebar-background: ${light.sidebarBackground};
  --color-sidebar-foreground: ${light.sidebarForeground};
  --color-sidebar-primary: ${light.sidebarPrimary};
  --color-sidebar-primary-foreground: ${light.sidebarPrimaryForeground};
  --color-sidebar-accent: ${light.sidebarAccent};
  --color-sidebar-accent-foreground: ${light.sidebarAccentForeground};
  --color-sidebar-border: ${light.sidebarBorder};
  --color-sidebar-ring: ${light.sidebarRing};
}

.light {
  --background: ${light.background};
  --foreground: ${light.foreground};
  --primary: ${light.primary};
  --primary-foreground: ${light.primaryForeground};
  --secondary: ${light.secondary};
  --secondary-foreground: ${light.secondaryForeground};
  --muted: ${light.muted};
  --muted-foreground: ${light.mutedForeground};
  --accent: ${light.accent};
  --accent-foreground: ${light.accentForeground};
  --border: ${light.border};
  --input: ${light.input};
  --ring: ${light.ring};
  --card: ${light.card};
  --card-foreground: ${light.cardForeground};
  --popover: ${light.popover};
  --popover-foreground: ${light.popoverForeground};
  --destructive: ${light.destructive};
  --destructive-foreground: ${light.destructiveForeground};
  --sidebar-background: ${light.sidebarBackground};
  --sidebar-foreground: ${light.sidebarForeground};
  --sidebar-primary: ${light.sidebarPrimary};
  --sidebar-primary-foreground: ${light.sidebarPrimaryForeground};
  --sidebar-accent: ${light.sidebarAccent};
  --sidebar-accent-foreground: ${light.sidebarAccentForeground};
  --sidebar-border: ${light.sidebarBorder};
  --sidebar-ring: ${light.sidebarRing};

  --color-background: ${light.background};
  --color-foreground: ${light.foreground};
  --color-primary: ${light.primary};
  --color-primary-foreground: ${light.primaryForeground};
  --color-secondary: ${light.secondary};
  --color-secondary-foreground: ${light.secondaryForeground};
  --color-accent: ${light.accent};
  --color-accent-foreground: ${light.accentForeground};
  --color-muted: ${light.muted};
  --color-muted-foreground: ${light.mutedForeground};
  --color-border: ${light.border};
  --color-input: ${light.input};
  --color-ring: ${light.ring};
  --color-card: ${light.card};
  --color-card-foreground: ${light.cardForeground};
  --color-popover: ${light.popover};
  --color-popover-foreground: ${light.popoverForeground};
  --color-destructive: ${light.destructive};
  --color-destructive-foreground: ${light.destructiveForeground};
  --color-sidebar-background: ${light.sidebarBackground};
  --color-sidebar-foreground: ${light.sidebarForeground};
  --color-sidebar-primary: ${light.sidebarPrimary};
  --color-sidebar-primary-foreground: ${light.sidebarPrimaryForeground};
  --color-sidebar-accent: ${light.sidebarAccent};
  --color-sidebar-accent-foreground: ${light.sidebarAccentForeground};
  --color-sidebar-border: ${light.sidebarBorder};
  --color-sidebar-ring: ${light.sidebarRing};
}

.dark {
  --background: ${dark.background};
  --foreground: ${dark.foreground};
  --primary: ${dark.primary};
  --primary-foreground: ${dark.primaryForeground};
  --secondary: ${dark.secondary};
  --secondary-foreground: ${dark.secondaryForeground};
  --muted: ${dark.muted};
  --muted-foreground: ${dark.mutedForeground};
  --accent: ${dark.accent};
  --accent-foreground: ${dark.accentForeground};
  --border: ${dark.border};
  --input: ${dark.input};
  --ring: ${dark.ring};
  --card: ${dark.card};
  --card-foreground: ${dark.cardForeground};
  --popover: ${dark.popover};
  --popover-foreground: ${dark.popoverForeground};
  --destructive: ${dark.destructive};
  --destructive-foreground: ${dark.destructiveForeground};
  --sidebar-background: ${dark.sidebarBackground};
  --sidebar-foreground: ${dark.sidebarForeground};
  --sidebar-primary: ${dark.sidebarPrimary};
  --sidebar-primary-foreground: ${dark.sidebarPrimaryForeground};
  --sidebar-accent: ${dark.sidebarAccent};
  --sidebar-accent-foreground: ${dark.sidebarAccentForeground};
  --sidebar-border: ${dark.sidebarBorder};
  --sidebar-ring: ${dark.sidebarRing};

  --color-background: ${dark.background};
  --color-foreground: ${dark.foreground};
  --color-primary: ${dark.primary};
  --color-primary-foreground: ${dark.primaryForeground};
  --color-secondary: ${dark.secondary};
  --color-secondary-foreground: ${dark.secondaryForeground};
  --color-accent: ${dark.accent};
  --color-accent-foreground: ${dark.accentForeground};
  --color-muted: ${dark.muted};
  --color-muted-foreground: ${dark.mutedForeground};
  --color-border: ${dark.border};
  --color-input: ${dark.input};
  --color-ring: ${dark.ring};
  --color-card: ${dark.card};
  --color-card-foreground: ${dark.cardForeground};
  --color-popover: ${dark.popover};
  --color-popover-foreground: ${dark.popoverForeground};
  --color-destructive: ${dark.destructive};
  --color-destructive-foreground: ${dark.destructiveForeground};
  --color-sidebar-background: ${dark.sidebarBackground};
  --color-sidebar-foreground: ${dark.sidebarForeground};
  --color-sidebar-primary: ${dark.sidebarPrimary};
  --color-sidebar-primary-foreground: ${dark.sidebarPrimaryForeground};
  --color-sidebar-accent: ${dark.sidebarAccent};
  --color-sidebar-accent-foreground: ${dark.sidebarAccentForeground};
  --color-sidebar-border: ${dark.sidebarBorder};
  --color-sidebar-ring: ${dark.sidebarRing};
}
`.trim();
}

export function generateFontImports(brand: Brand): string {
  const { fonts } = brand;
  const fontNames = new Set([fonts.heading, fonts.body]);
  return Array.from(fontNames)
    .map(
      (name) =>
        `@import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(name)}:wght@300;400;500;600;700;800;900&display=swap');`
    )
    .join("\n");
}
