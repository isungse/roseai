-- Deletes adoption inquiries one year after they were received: the retention
-- period the privacy notice on /inquiry states. Change the notice
-- (messages/ko.json `inquiry.form.consent`) and this interval together.
--
-- Needs Supabase Cron (the pg_cron extension): enable it in the Supabase
-- Dashboard under Integrations -> Cron, then run this in the SQL Editor.
-- Scheduling the same job name again replaces the job, so it is safe to rerun.

do $$
begin
  if not exists (select 1 from pg_extension where extname = 'pg_cron') then
    raise exception 'Enable Supabase Cron (pg_cron) first: Dashboard -> Integrations -> Cron';
  end if;
end
$$;

select cron.schedule(
  'works-inquiries-retention',
  '15 18 * * *', -- every day at 18:15 GMT = 03:15 in Korea
  $$ delete from public.works_inquiries where created_at < now() - interval '1 year' $$
);
