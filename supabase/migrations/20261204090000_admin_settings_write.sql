-- Lets admins write to `settings` directly from the browser (previously
-- read-only to everyone, with no write policy at all). Needed so the admin
-- panel can grow the care-tags catalog itself (CAMBIOS §6 follow-up).

create policy "settings_admin_all" on settings
for all to authenticated
using (is_admin())
with check (is_admin());

insert into settings (key, value) values
  ('care_tags_catalog', '["Lavaggio a mano", "Acqua fredda (max 30°)", "In sacchetto a rete", "Non candeggiare", "Non asciugare in asciugatrice", "Asciugare in piano", "Non stirare"]'::jsonb)
on conflict (key) do nothing;
