alter table public.learning_events
  drop constraint if exists learning_events_event_name_check;

alter table public.learning_events
  add constraint learning_events_event_name_check check (
    event_name in (
      'page_view',
      'category_select',
      'word_view',
      'audio_play',
      'record_start',
      'record_stop',
      'record_playback',
      'word_previous',
      'word_next',
      'category_complete',
      'signup_click',
      'reward_unlock',
      'reward_view'
    )
  );
