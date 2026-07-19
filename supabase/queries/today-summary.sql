-- 一键看懂今天测试情况
-- 在 Supabase → SQL Editor 粘贴后点 Run

WITH today AS (
  SELECT *
  FROM public.learning_events
  WHERE created_at >= date_trunc('day', now())
    AND created_at <  date_trunc('day', now()) + interval '1 day'
)

SELECT '今日指标' AS 分组, '访问人数（打开首页）' AS 指标, COUNT(DISTINCT session_id) FILTER (
  WHERE event_name = 'page_view' AND page_path = '/'
)::text AS 数值
FROM today

UNION ALL
SELECT '今日指标', '选分类人数', COUNT(DISTINCT session_id) FILTER (
  WHERE event_name = 'category_select'
)::text FROM today

UNION ALL
SELECT '今日指标', '开始录音人数', COUNT(DISTINCT session_id) FILTER (
  WHERE event_name = 'record_start'
)::text FROM today

UNION ALL
SELECT '今日指标', '完成分类人数', COUNT(DISTINCT session_id) FILTER (
  WHERE event_name = 'category_complete'
)::text FROM today

UNION ALL
SELECT '今日指标', '点击报名人数', COUNT(DISTINCT session_id) FILTER (
  WHERE event_name = 'signup_click'
)::text FROM today

UNION ALL
SELECT '今日指标', '总操作次数（所有事件）', COUNT(*)::text FROM today

UNION ALL
SELECT '今日指标', '听原音次数', COUNT(*) FILTER (
  WHERE event_name = 'audio_play'
)::text FROM today

UNION ALL
SELECT '今日指标', '开始录音次数', COUNT(*) FILTER (
  WHERE event_name = 'record_start'
)::text FROM today

UNION ALL
SELECT '今日指标', '完成分类次数', COUNT(*) FILTER (
  WHERE event_name = 'category_complete'
)::text FROM today

UNION ALL
SELECT '今日指标', '独立访客数（localStorage 编号）', COUNT(DISTINCT session_id)::text FROM today

ORDER BY 分组, 指标;

-- ─────────────────────────────────────────────
-- 补充：今天每个会话做了什么（最近 20 条，按时间倒序）
-- 若上面结果已够用，下面这段可单独 Run，也可一起 Run

SELECT
  session_id,
  source AS 来源,
  event_name AS 事件,
  page_path AS 页面,
  category_slug AS 分类,
  word_id AS 单词,
  created_at AS 时间
FROM public.learning_events
WHERE created_at >= date_trunc('day', now())
  AND created_at <  date_trunc('day', now()) + interval '1 day'
ORDER BY created_at DESC
LIMIT 20;
