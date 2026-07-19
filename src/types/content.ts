export interface WordItem {
  id: string;
  textEn: string;
  translationZh: string;
  imagePath: string;
  audioPath: string;
  rewardCardImagePath?: string;
  order: number;
}

export interface WordCategory {
  id: string;
  slug: string;
  nameEn: string;
  nameZh: string;
  descriptionZh: string;
  coverImagePath: string;
  order: number;
  enabled: boolean;
  words: WordItem[];
}
