create extension if not exists pgcrypto;

create table if not exists public.learning_events (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null,
  source text not null default 'direct',
  event_name text not null check (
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
      'signup_click'
    )
  ),
  page_path text not null,
  category_slug text,
  word_id text,
  word_index integer,
  properties jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists learning_events_created_at_idx
  on public.learning_events (created_at desc);

create index if not exists learning_events_session_id_idx
  on public.learning_events (session_id);

create index if not exists learning_events_source_event_idx
  on public.learning_events (source, event_name);

create index if not exists learning_events_category_event_idx
  on public.learning_events (category_slug, event_name);

alter table public.learning_events enable row level security;
