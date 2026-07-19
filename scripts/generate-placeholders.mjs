import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const publicRoot = join(process.cwd(), "public");

const minimalWebp = Buffer.from(
  "UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAwA0JaQAA3AA/vuUAAA=",
  "base64"
);

const minimalMp3 = Buffer.from([
  0x49, 0x44, 0x33, 0x03, 0x00, 0x00, 0x00, 0x00, 0x00, 0x16,
  0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
  0xff, 0xf3, 0x48, 0xc0, 0x00, 0x00, 0x00, 0x03, 0x48, 0x00,
  0x00, 0x00, 0x00, 0x49, 0x6e, 0x66, 0x6f, 0x00, 0x00, 0x00,
  0x0f, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0xc0, 0x00,
]);

const categories = [
  {
    cover: "images/categories/fruits.webp",
    slug: "fruits",
    words: [
      "apple",
      "banana",
      "orange",
      "pear",
      "grape",
      "watermelon",
      "strawberry",
      "peach",
    ],
  },
  {
    cover: "images/categories/animals.webp",
    slug: "animals",
    words: [
      "cat",
      "dog",
      "rabbit",
      "tiger",
      "lion",
      "elephant",
      "monkey",
      "panda",
    ],
  },
  {
    cover: "images/categories/vehicles.webp",
    slug: "vehicles",
    words: [
      "car",
      "bus",
      "train",
      "bicycle",
      "airplane",
      "ship",
      "taxi",
      "subway",
    ],
  },
];

function writeAsset(relativePath, data) {
  const fullPath = join(publicRoot, relativePath);
  mkdirSync(dirname(fullPath), { recursive: true });
  writeFileSync(fullPath, data);
}

for (const category of categories) {
  writeAsset(category.cover, minimalWebp);
  for (const word of category.words) {
    writeAsset(`images/words/${category.slug}/${word}.webp`, minimalWebp);
    writeAsset(`images/rewards/${category.slug}/${word}.webp`, minimalWebp);
    writeAsset(`audio/words/${category.slug}/${word}.mp3`, minimalMp3);
  }
}

console.log("Generated placeholder assets.");
