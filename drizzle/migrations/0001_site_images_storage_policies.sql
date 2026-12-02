create policy "site_images_admin_all"
on storage.objects
for all
to authenticated
using (
  bucket_id = 'site-images'
  and (select public.has_role((select auth.uid()), 'admin'))
)
with check (
  bucket_id = 'site-images'
  and (select public.has_role((select auth.uid()), 'admin'))
);