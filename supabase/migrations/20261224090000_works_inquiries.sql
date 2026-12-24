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

-- Two layers keep the table private. Row level security is on with no policy,
-- so the browser roles see no rows; the grants below take the table out of
-- their reach altogether and leave the site's server key with the two things
-- it does: count recent inquiries and insert one. Reading and handling
-- inquiries happens in Supabase Studio.
alter table public.works_inquiries enable row level security;

revoke all on table public.works_inquiries from anon, authenticated, service_role;
grant select, insert on table public.works_inquiries to service_role;
