select
  count(distinct session_id) filter (
    where event_name = 'page_view' and page_path = '/'
  ) as homepage_sessions,
  count(distinct session_id) filter (
    where event_name = 'category_select'
  ) as category_select_sessions,
  count(distinct session_id) filter (
    where event_name = 'audio_play'
  ) as audio_play_sessions,
  count(distinct session_id) filter (
    where event_name = 'record_start'
  ) as record_start_sessions,
  count(distinct session_id) filter (
    where event_name = 'category_complete'
  ) as category_complete_sessions,
  count(distinct session_id) filter (
    where event_name = 'signup_click'
  ) as signup_click_sessions
from public.learning_events
where created_at >= now() - interval '30 days';
