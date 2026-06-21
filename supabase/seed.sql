-- ============================================================
--  Seed  starting structure (categories + subcategories).
--  Media items are added later via the admin upload flow.
--  Safe to re-run: upserts by slug.
-- ============================================================

insert into categories (slug, name, description, position) values
  ('events',        'Events & Aftermovies',    'Event-Fotografie und Aftermovies – wir halten den Moment fest und machen ihn erlebbar.', 0),
  ('fotoshootings', 'Fotoshootings',           'Fotoshootings für Privat & Business – authentisch und professionell.',                   1),
  ('content',       'Content für Unternehmen', 'Social-Media-Content für Unternehmen – Reels, Produkt- und Markeninhalte.',               2)
on conflict (slug) do update
  set name = excluded.name, description = excluded.description, position = excluded.position;

-- Subcategories (resolve category by slug) --------------------
insert into subcategories (category_id, slug, name, description, position)
select c.id, v.slug, v.name, v.description, v.position
from (values
  ('events',        'rhinos',            'Rhinos',                'Sportevent – Spieltage und Backstage.', 0),
  ('events',        'summer-opening',    'Summer Opening',        'Party-Aftermovie und Galerie.',         1),
  ('events',        'hochzeit-anna-tom', 'Hochzeit Anna & Tom',   'Trauung und Feier – cinematic.',        2),
  ('fotoshootings', 'privat',            'Privat',                'Porträt, Familie und persönliche Shootings.', 0),
  ('fotoshootings', 'business',          'Business',              'Team-Fotos, Headshots und Imagebilder.',      1),
  ('content',       'social-reels',      'Social Media Reels',    'Vertikale Reels für Instagram & TikTok.',     0),
  ('content',       'marke-produkt',     'Marke & Produkt',       'Produkt- und Markeninhalte für Kampagnen.',   1)
) as v(cat_slug, slug, name, description, position)
join categories c on c.slug = v.cat_slug
on conflict (category_id, slug) do update
  set name = excluded.name, description = excluded.description, position = excluded.position;
