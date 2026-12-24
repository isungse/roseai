-- ROSE-AI WORKS adoption inquiries (the 1:1 inquiry form at /inquiry).
-- Apply in the Supabase project that the site's NEXT_PUBLIC_SUPABASE_URL
-- points to: Supabase Studio -> SQL Editor -> paste -> Run.
--
-- The length and value checks mirror lib/data/inquiry.ts and
-- lib/inquiry/validate.ts; change them together.

create table public.works_inquiries (
  id             uuid primary key default gen_random_uuid(),
  company        text not null check (char_length(company) between 1 and 100),
  contact_name   text not null check (char_length(contact_name) between 1 and 50),
  email          text not null check (char_length(email) between 3 and 254),
  phone          text check (char_length(phone) between 1 and 30),
  headcount      text check (headcount in ('up_to_50', 'up_to_300', 'up_to_1000', 'over_1000')),
  topic          text not null check (topic in ('adoption', 'demo', 'feature', 'other')),
  message        text not null check (char_length(message) between 1 and 2000),
  -- Which privacy notice the visitor agreed to, and when.
  notice_version text not null check (char_length(notice_version) between 1 and 20),
  consented_at   timestamptz not null,
  -- Keyed hash of the visitor's address; only used to limit repeated submissions.
  ip_hash        text check (char_length(ip_hash) = 64),
  -- Filled in by the operator while handling the inquiry.
  status         text not null default 'new'
                 check (status in ('new', 'replied', 'closed', 'spam')),
  notes          text,
  created_at     timestamptz not null default now()
);

create index works_inquiries_created_at_idx
  on public.works_inquiries (created_at desc);

create index works_inquiries_ip_hash_created_at_idx
  on public.works_inquiries (ip_hash, created_at desc)
  where ip_hash is not null;

-- At most five inquiries an hour from one address. The limit lives here, where
-- the row is stored: a count the server made before inserting would let
-- submissions that arrive together all see the same number and all get in.
-- The advisory lock makes inserts from one address take turns, so each one
-- counts the rows committed before it (read committed, the default: the count
-- runs after the wait and sees them).
--
-- PT429 reaches the site as HTTP 429 with "code": "PT429" (PostgREST maps the
-- PTxyz class to the status). lib/inquiry/store.ts reads the code and the form
-- asks the visitor to try again later.
create function public.works_inquiries_limit_per_address()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.ip_hash is null then
    return new;
  end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtext('public.works_inquiries'),
    pg_catalog.hashtext(new.ip_hash)
  );

  if (
    select count(*)
    from public.works_inquiries
    where ip_hash = new.ip_hash
      and created_at > pg_catalog.now() - interval '1 hour'
  ) >= 5 then
    raise sqlstate 'PT429' using message = 'inquiry limit reached for this address';
  end if;

  return new;
end
$$;

-- A trigger function cannot be called on its own; the default grants go anyway.
revoke all on function public.works_inquiries_limit_per_address()
  from public, anon, authenticated, service_role;

create trigger works_inquiries_limit_per_address
  before insert on public.works_inquiries
  for each row execute function public.works_inquiries_limit_per_address();

-- Two layers keep the table private. Row level security is on with no policy,
-- so the browser roles see no rows; the grants below take the table out of
-- their reach altogether and leave the site's server key with the one thing
-- it does: insert an inquiry. `select` is there for the limit above, which
-- counts with the inserting role's rights. Reading and handling inquiries
-- happens in Supabase Studio.
alter table public.works_inquiries enable row level security;

revoke all on table public.works_inquiries from anon, authenticated, service_role;
grant select, insert on table public.works_inquiries to service_role;
