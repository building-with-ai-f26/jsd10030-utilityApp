-- Run after backing up public.utility_trips and public.utility_bills.
-- Existing records stay available, including accounts already above a limit.
begin;
set local lock_timeout = '5s';
lock table public.utility_trips, public.utility_bills in share row exclusive mode;

create schema utility_quota;
revoke all on schema utility_quota from public, anon, authenticated;

create table utility_quota.usage (
  owner_id uuid not null references auth.users(id) on delete cascade,
  resource text not null,
  saved_count bigint not null check (saved_count >= 0),
  primary key (owner_id, resource)
);
alter table utility_quota.usage enable row level security;
revoke all on table utility_quota.usage from public, anon, authenticated;

insert into utility_quota.usage (owner_id, resource, saved_count)
select owner_id, 'utility_trips', count(*) from public.utility_trips group by owner_id
union all
select owner_id, 'utility_bills', count(*) from public.utility_bills group by owner_id;

create function utility_quota.record_change() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  account_limit integer := tg_argv[0]::integer;
begin
  if tg_op = 'DELETE' then
    update utility_quota.usage set saved_count = saved_count - 1
    where owner_id = old.owner_id and resource = tg_table_name;
    return old;
  end if;

  -- The locked counter row serializes concurrent saves for each account/resource.
  -- A denied write rolls back the inserted bill or trip in the same transaction.
  insert into utility_quota.usage as usage (owner_id, resource, saved_count)
  values (new.owner_id, tg_table_name, 1)
  on conflict (owner_id, resource) do update
    set saved_count = usage.saved_count + 1
    where usage.saved_count < account_limit;

  if not found then
    raise exception 'Account storage limit reached for % (%).', tg_table_name, account_limit
      using errcode = '23514';
  end if;
  return new;
end;
$$;
revoke all on function utility_quota.record_change() from public, anon, authenticated;

create trigger limit_private_trips after insert or delete on public.utility_trips
  for each row execute function utility_quota.record_change('25');
create trigger limit_private_bills after insert or delete on public.utility_bills
  for each row execute function utility_quota.record_change('100');
commit;
