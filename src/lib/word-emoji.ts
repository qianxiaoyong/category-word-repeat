const wordEmojis: Record<string, string> = {
  apple: "🍎",
  banana: "🍌",
  orange: "🍊",
  pear: "🍐",
  grape: "🍇",
  watermelon: "🍉",
  strawberry: "🍓",
  peach: "🍑",
  cat: "🐱",
  dog: "🐶",
  rabbit: "🐰",
  tiger: "🐯",
  lion: "🦁",
  elephant: "🐘",
  monkey: "🐵",
  panda: "🐼",
  car: "🚗",
  bus: "🚌",
  train: "🚂",
  bicycle: "🚲",
  airplane: "✈️",
  ship: "🚢",
  taxi: "🚕",
  subway: "🚇",
};

export function getWordEmoji(textEn: string): string {
  return wordEmojis[textEn.toLowerCase()] ?? "📖";
}

export function isPlaceholderImage(naturalWidth: number, naturalHeight: number): boolean {
  return naturalWidth <= 4 && naturalHeight <= 4;
}
