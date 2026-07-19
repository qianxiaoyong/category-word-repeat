export const ANALYTICS_EVENT_NAMES = [
  "page_view",
  "category_select",
  "word_view",
  "audio_play",
  "record_start",
  "record_stop",
  "record_playback",
  "word_previous",
  "word_next",
  "category_complete",
  "signup_click",
  "reward_unlock",
  "reward_view",
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENT_NAMES)[number];

export interface LearningEventInput {
  sessionId: string;
  source: string;
  eventName: AnalyticsEventName;
  pagePath: string;
  categorySlug?: string;
  wordId?: string;
  wordIndex?: number;
  properties?: Record<string, string | number | boolean | null>;
}

export interface LearningSessionState {
  categorySlug: string;
  currentWordIndex: number;
  viewedWordIds: string[];
  unlockedRewardWordIds: string[];
  audioPlayCount: number;
  recordingStartCount: number;
  recordingPlaybackCount: number;
  startedAt: number;
  completedAt: number | null;
  isCompleted: boolean;
}
