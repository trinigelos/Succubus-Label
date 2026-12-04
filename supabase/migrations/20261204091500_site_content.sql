-- Lets the admin edit the text and photos that customers see on the public
-- pages (home, footer, legal/info pages), without touching code.
-- Same shape as `settings`: key/value, public read, admin write. Missing
-- keys fall back to the defaults baked into lib/content-schema.ts, so the
-- site works even before anything has been edited here.

create table site_content (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

alter table site_content enable row level security;

create policy "site_content_public_read" on site_content
for select to anon, authenticated
using (true);

create policy "site_content_admin_all" on site_content
for all to authenticated
using (is_admin())
with check (is_admin());

-- Bucket for photos uploaded to replace the default home/footer images.
insert into storage.buckets (id, name, public)
values ('site-content', 'site-content', true)
on conflict (id) do nothing;

create policy "site_content_photos_public_read" on storage.objects
for select to anon, authenticated
using (bucket_id = 'site-content');

create policy "site_content_photos_admin_write" on storage.objects
for all to authenticated
using (bucket_id = 'site-content' and is_admin())
with check (bucket_id = 'site-content' and is_admin());
