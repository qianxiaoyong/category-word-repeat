select
  category_slug,
  count(distinct session_id) filter (
    where event_name = 'category_select'
  ) as starters,
  count(distinct session_id) filter (
    where event_name = 'record_start'
  ) as recorders,
  count(distinct session_id) filter (
    where event_name = 'category_complete'
  ) as completers
from public.learning_events
where category_slug is not null
  and created_at >= now() - interval '30 days'
group by category_slug
order by starters desc;
