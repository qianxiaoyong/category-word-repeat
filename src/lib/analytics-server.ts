import type { ValidatedLearningEvent } from "./analytics-schema";
import { getSupabaseServerClient } from "./supabase-server";

export async function insertLearningEvent(
  event: ValidatedLearningEvent
): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseServerClient();
  if (!client) {
    return { ok: true };
  }

  const { error } = await client.from("learning_events").insert({
    session_id: event.sessionId,
    source: event.source,
    event_name: event.eventName,
    page_path: event.pagePath,
    category_slug: event.categorySlug ?? null,
    word_id: event.wordId ?? null,
    word_index: event.wordIndex ?? null,
    properties: event.properties ?? {},
  });

  if (error) {
    console.error("[analytics] failed to insert event:", error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true };
}
