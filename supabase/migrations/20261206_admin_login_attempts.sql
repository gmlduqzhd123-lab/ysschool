-- YSSCHOOL admin login attempt throttle (shared across serverless instances)
-- Replaces the per-instance in-memory Map so brute-force limits hold globally.

create table if not exists public.admin_login_attempts (
  client_key text primary key check (char_length(client_key) between 8 and 64),
  failure_count integer not null default 0 check (failure_count >= 0),
  reset_at timestamptz not null,
  updated_at timestamptz not null default now()
);

create index if not exists admin_login_attempts_reset_idx
  on public.admin_login_attempts (reset_at);

alter table public.admin_login_attempts enable row level security;

-- No anon/authenticated policies are intentionally created.
-- Only the Next.js server routes (service role) read/write this table.

create or replace function public.record_admin_login_failure(
  p_client_key text,
  p_window_seconds integer default 600
)
returns table (attempt_count integer, blocked_until timestamptz)
language sql
security invoker
set search_path = ''
as $$
  delete from public.admin_login_attempts
  where reset_at < now() - interval '1 day';

  insert into public.admin_login_attempts as a (client_key, failure_count, reset_at, updated_at)
  values (p_client_key, 1, now() + make_interval(secs => p_window_seconds), now())
  on conflict (client_key) do update
    set failure_count = case when a.reset_at <= now() then 1 else a.failure_count + 1 end,
        reset_at = case
          when a.reset_at <= now() then now() + make_interval(secs => p_window_seconds)
          else a.reset_at
        end,
        updated_at = now()
  returning a.failure_count, a.reset_at;
$$;

revoke all on function public.record_admin_login_failure(text, integer) from public, anon, authenticated;
grant execute on function public.record_admin_login_failure(text, integer) to service_role;
