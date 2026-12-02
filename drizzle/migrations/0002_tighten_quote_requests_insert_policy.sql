drop policy if exists "quote_requests_insert" on public.quote_requests;

create policy "quote_requests_insert"
on public.quote_requests
for insert
to anon, authenticated
with check (
  length(btrim(name)) between 1 and 120
  and length(btrim(phone)) between 6 and 40
  and length(btrim(location)) between 1 and 120
  and length(btrim(service)) between 1 and 120
  and length(btrim(details)) between 1 and 3000
  and (company is null or length(btrim(company)) <= 120)
  and (email is null or (length(btrim(email)) <= 200 and position('@' in email) > 1))
  and (property_type is null or length(btrim(property_type)) <= 100)
  and status = 'new'
  and notes is null
  and follow_up_date is null
);