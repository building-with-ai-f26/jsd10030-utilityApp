-- Apply after private_trip_limits. Each calculator result is an immutable snapshot.
begin;
create table public.utility_saved_results (
  id uuid primary key,
  owner_id uuid not null references auth.users(id) on delete cascade,
  tool_id text not null check (tool_id ~ '^[a-z0-9_-]{1,40}$'),
  title text not null check (char_length(title) between 1 and 80 and title = btrim(title)),
  snapshot jsonb not null check (
    jsonb_typeof(snapshot) = 'array' and jsonb_array_length(snapshot) between 1 and 200
    and octet_length(snapshot::text) <= 65536
  ),
  created_at timestamptz not null default now()
);
create index utility_saved_results_by_owner on public.utility_saved_results(owner_id, created_at desc);
alter table public.utility_saved_results enable row level security;
revoke all on public.utility_saved_results from public, anon, authenticated;
grant select, delete on public.utility_saved_results to authenticated;
grant insert (id, owner_id, tool_id, title, snapshot) on public.utility_saved_results to authenticated;
create policy saved_results_read on public.utility_saved_results for select to authenticated
  using (owner_id = (select auth.uid()));
create policy saved_results_insert on public.utility_saved_results for insert to authenticated
  with check (owner_id = (select auth.uid()));
create policy saved_results_delete on public.utility_saved_results for delete to authenticated
  using (owner_id = (select auth.uid()));
create trigger limit_saved_results after insert or delete on public.utility_saved_results
  for each row execute function utility_quota.record_change('100');
commit;
