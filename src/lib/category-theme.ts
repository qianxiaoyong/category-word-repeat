export interface CategoryTheme {
  accent: string;
  accentDark: string;
  accentLight: string;
  emoji: string;
}

const themes: Record<string, CategoryTheme> = {
  fruits: {
    accent: "#FF8A65",
    accentDark: "#F4511E",
    accentLight: "#FFF3EE",
    emoji: "🍎",
  },
  animals: {
    accent: "#4ADE80",
    accentDark: "#16A34A",
    accentLight: "#ECFDF5",
    emoji: "🐱",
  },
  vehicles: {
    accent: "#60A5FA",
    accentDark: "#2563EB",
    accentLight: "#EFF6FF",
    emoji: "🚗",
  },
};

const fallbackTheme: CategoryTheme = {
  accent: "#3B82F6",
  accentDark: "#2563EB",
  accentLight: "#EFF6FF",
  emoji: "📚",
};

export function getCategoryTheme(slug: string): CategoryTheme {
  return themes[slug] ?? fallbackTheme;
}
