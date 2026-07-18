select
  source,
  count(distinct session_id) filter (
    where event_name = 'page_view' and page_path = '/'
  ) as visits,
  count(distinct session_id) filter (
    where event_name = 'record_start'
  ) as recorders,
  count(distinct session_id) filter (
    where event_name = 'category_complete'
  ) as completers,
  count(distinct session_id) filter (
    where event_name = 'signup_click'
  ) as signup_clickers
from public.learning_events
where created_at >= now() - interval '30 days'
group by source
order by visits desc;
