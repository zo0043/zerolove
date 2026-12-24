-- 可选：在 Supabase SQL Editor 中运行此脚本即可启用手机/电脑云端同步
create table if not exists public.cupid_state (
  id text primary key,
  payload jsonb not null,
  updated_at timestamptz default now()
);

-- 建议开启 RLS 并配合 Supabase Auth 限制仅本人读写
alter table public.cupid_state enable row level security;
