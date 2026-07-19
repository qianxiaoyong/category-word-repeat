import type { WordCategory } from "@/types/content";

function createWords(
  categorySlug: string,
  prefix: string,
  items: Array<{ textEn: string; translationZh: string }>
) {
  return items.map((item, index) => ({
    id: `${prefix}-${item.textEn}`,
    textEn: item.textEn,
    translationZh: item.translationZh,
    imagePath: `/images/words/${categorySlug}/${item.textEn}.webp`,
    audioPath: `/audio/words/${categorySlug}/${item.textEn}.mp3`,
    rewardCardImagePath: `/images/rewards/${categorySlug}/${item.textEn}.webp`,
    order: index + 1,
  }));
}

export const categories: WordCategory[] = [
  {
    id: "category-fruits",
    slug: "fruits",
    nameEn: "Fruits",
    nameZh: "水果",
    descriptionZh: "认识常见水果单词",
    coverImagePath: "/images/categories/fruits.webp",
    order: 1,
    enabled: true,
    words: createWords("fruits", "fruit", [
      { textEn: "apple", translationZh: "苹果" },
      { textEn: "banana", translationZh: "香蕉" },
      { textEn: "orange", translationZh: "橙子" },
      { textEn: "pear", translationZh: "梨" },
      { textEn: "grape", translationZh: "葡萄" },
      { textEn: "watermelon", translationZh: "西瓜" },
      { textEn: "strawberry", translationZh: "草莓" },
      { textEn: "peach", translationZh: "桃子" },
    ]),
  },
  {
    id: "category-animals",
    slug: "animals",
    nameEn: "Animals",
    nameZh: "动物",
    descriptionZh: "认识常见动物单词",
    coverImagePath: "/images/categories/animals.webp",
    order: 2,
    enabled: true,
    words: createWords("animals", "animal", [
      { textEn: "cat", translationZh: "猫" },
      { textEn: "dog", translationZh: "狗" },
      { textEn: "rabbit", translationZh: "兔子" },
      { textEn: "tiger", translationZh: "老虎" },
      { textEn: "lion", translationZh: "狮子" },
      { textEn: "elephant", translationZh: "大象" },
      { textEn: "monkey", translationZh: "猴子" },
      { textEn: "panda", translationZh: "熊猫" },
    ]),
  },
  {
    id: "category-vehicles",
    slug: "vehicles",
    nameEn: "Vehicles",
    nameZh: "交通工具",
    descriptionZh: "认识常见交通工具单词",
    coverImagePath: "/images/categories/vehicles.webp",
    order: 3,
    enabled: true,
    words: createWords("vehicles", "vehicle", [
      { textEn: "car", translationZh: "汽车" },
      { textEn: "bus", translationZh: "公共汽车" },
      { textEn: "train", translationZh: "火车" },
      { textEn: "bicycle", translationZh: "自行车" },
      { textEn: "airplane", translationZh: "飞机" },
      { textEn: "ship", translationZh: "轮船" },
      { textEn: "taxi", translationZh: "出租车" },
      { textEn: "subway", translationZh: "地铁" },
    ]),
  },
];

export function getEnabledCategories(): WordCategory[] {
  return categories
    .filter((category) => category.enabled)
    .sort((a, b) => a.order - b.order);
}

export function getCategoryBySlug(
  categorySlug: string
): WordCategory | undefined {
  return categories.find(
    (category) => category.slug === categorySlug && category.enabled
  );
}
