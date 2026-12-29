-- My Academy : schéma Supabase (tables, droits d'accès, stockage).
-- À exécuter en premier, puis seed.sql. Testez d'abord sur un projet de préproduction.

-- ---------- Profils ----------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  first_name text not null default '' check (char_length(first_name) <= 80),
  last_name text not null default '' check (char_length(last_name) <= 80),
  email text not null default '',
  avatar text not null default '',
  goal text not null default '' check (char_length(goal) <= 500),
  role text not null default 'learner' check (role in ('learner', 'admin')),
  created_at timestamptz not null default now()
);

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin');
$$;

-- Crée le profil à l'inscription. Le rôle est toujours « learner ».
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, first_name, last_name, email)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'first_name', ''), 80),
    left(coalesce(new.raw_user_meta_data ->> 'last_name', ''), 80),
    coalesce(new.email, '')
  );
  return new;
end;
$$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Contenus ----------
-- Les textes bilingues sont en jsonb : {"fr": "...", "en": "..."}
create table public.site (id text primary key, data jsonb not null);

create table public.categories (
  id text primary key, slug text not null unique, icon text not null default 'book',
  title jsonb not null, description jsonb not null, position int not null default 0
);

create table public.courses (
  id text primary key, slug text not null unique,
  category_id text not null references public.categories (id),
  title jsonb not null, summary jsonb not null, description jsonb not null,
  level text not null default 'beginner' check (level in ('beginner', 'intermediate', 'advanced')),
  duration_min int check (duration_min >= 0),
  thumbnail text not null default '', trailer_url text not null default '',
  featured boolean not null default true, published boolean not null default false,
  is_demo boolean not null default false, position int not null default 0
);

create table public.modules (
  id text primary key, course_id text not null references public.courses (id) on delete cascade,
  title jsonb not null, position int not null default 0
);

create table public.lessons (
  id text primary key, course_id text not null references public.courses (id) on delete cascade,
  module_id text not null references public.modules (id) on delete cascade,
  title jsonb not null, duration_min int check (duration_min >= 0), position int not null default 0
);

-- Séparé de « lessons » : le programme est public, la vidéo et le cours sont réservés aux inscrits.
create table public.lesson_contents (
  id text primary key references public.lessons (id) on delete cascade,
  course_id text not null references public.courses (id) on delete cascade,
  video_url text not null default '', body jsonb not null default '{"fr":"","en":""}'
);

create table public.resources (
  id text primary key, course_id text not null references public.courses (id) on delete cascade,
  title jsonb not null, kind text not null default 'link' check (kind in ('link', 'pdf', 'xlsx', 'zip', 'code')),
  url text not null, position int not null default 0
);

create table public.faqs (id text primary key, question jsonb not null, answer jsonb not null, position int not null default 0);
create table public.kb (
  id text primary key, question jsonb not null, answer jsonb not null,
  keywords text not null default '', position int not null default 0
);

create table public.posts (
  id text primary key, slug text not null unique, category text not null default 'tech',
  title jsonb not null, excerpt jsonb not null, body jsonb not null, image text not null default '',
  published boolean not null default false, is_demo boolean not null default false,
  published_at date not null default current_date
);

create table public.testimonials (
  id text primary key, name text not null, course jsonb not null, quote jsonb not null,
  rating int check (rating between 1 and 5), photo text not null default '',
  published boolean not null default false, is_demo boolean not null default false, position int not null default 0
);

-- ---------- Activité ----------
create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  course_id text not null references public.courses (id) on delete cascade,
  last_lesson_id text references public.lessons (id) on delete set null,
  created_at timestamptz not null default now(),
  unique (user_id, course_id)
);

create table public.progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  course_id text not null references public.courses (id) on delete cascade,
  lesson_id text not null references public.lessons (id) on delete cascade,
  completed_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  subject text not null default '' check (char_length(subject) <= 200),
  body text not null check (char_length(body) between 1 and 4000),
  handled boolean not null default false,
  created_at timestamptz not null default now()
);

create index on public.courses (category_id);
create index on public.modules (course_id);
create index on public.lessons (course_id);
create index on public.lessons (module_id);
create index on public.lesson_contents (course_id);
create index on public.resources (course_id);
create index on public.enrollments (course_id);
create index on public.progress (course_id);
create index on public.progress (lesson_id);

create function public.is_enrolled(course text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.enrollments where user_id = (select auth.uid()) and course_id = course);
$$;

create function public.is_published(course text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.courses where id = course and published);
$$;

create function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null or public.is_admin() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;
revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- ---------- Droits (RLS) ----------
do $$
declare name text;
begin
  foreach name in array array['profiles','site','categories','courses','modules','lessons','lesson_contents','resources',
    'faqs','kb','posts','testimonials','enrollments','progress','messages'] loop
    execute format('alter table public.%I enable row level security', name);
    execute format('revoke all on public.%I from anon, authenticated', name);
  end loop;

  -- Contenus : l'administratrice gère tout.
  foreach name in array array['site','categories','courses','modules','lessons','lesson_contents','resources',
    'faqs','kb','posts','testimonials'] loop
    execute format('grant select, insert, update, delete on public.%I to authenticated', name);
    execute format('create policy "admin" on public.%I for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))', name);
  end loop;

  -- Lecture publique.
  foreach name in array array['site','categories','faqs','kb'] loop
    execute format('grant select on public.%I to anon', name);
    execute format('create policy "lecture" on public.%I for select to anon, authenticated using (true)', name);
  end loop;
  foreach name in array array['courses','posts','testimonials'] loop
    execute format('grant select on public.%I to anon', name);
    execute format('create policy "lecture" on public.%I for select to anon, authenticated using (published)', name);
  end loop;
  foreach name in array array['modules','lessons'] loop
    execute format('grant select on public.%I to anon', name);
    execute format('create policy "lecture" on public.%I for select to anon, authenticated using (public.is_published(course_id))', name);
  end loop;

  -- Réservé aux inscrits.
  foreach name in array array['lesson_contents','resources'] loop
    execute format('create policy "inscrits" on public.%I for select to authenticated using (public.is_enrolled(course_id))', name);
  end loop;
end $$;

-- Un apprenant modifie son profil, mais ni son rôle ni son e-mail (droits par colonne).
grant select on public.profiles to authenticated;
grant update (first_name, last_name, goal, avatar) on public.profiles to authenticated;
create policy "lecture" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));
create policy "modification" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

grant select on public.enrollments to authenticated;
grant insert (user_id, course_id) on public.enrollments to authenticated;
grant update (last_lesson_id) on public.enrollments to authenticated;
create policy "lecture" on public.enrollments for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy "inscription" on public.enrollments for insert to authenticated
  with check (user_id = (select auth.uid()) and public.is_published(course_id));
create policy "reprise" on public.enrollments for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

grant select, delete on public.progress to authenticated;
grant insert (user_id, course_id, lesson_id) on public.progress to authenticated;
create policy "lecture" on public.progress for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy "ajout" on public.progress for insert to authenticated
  with check (user_id = (select auth.uid()) and public.is_enrolled(course_id)
    and exists (select 1 from public.lessons l where l.id = lesson_id and l.course_id = progress.course_id));
create policy "retrait" on public.progress for delete to authenticated using (user_id = (select auth.uid()));

grant insert (name, email, subject, body) on public.messages to anon, authenticated;
grant select, delete on public.messages to authenticated;
grant update (handled) on public.messages to authenticated;
create policy "envoi" on public.messages for insert to anon, authenticated with check (true);
create policy "lecture" on public.messages for select to authenticated using ((select public.is_admin()));
create policy "traitement" on public.messages for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "suppression" on public.messages for delete to authenticated using ((select public.is_admin()));

-- ---------- Stockage ----------
-- media : images publiques. avatars : photos privées. course-files : vidéos et fichiers réservés aux inscrits.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('media', 'media', true, 52428800, array['image/jpeg','image/png','image/webp','video/mp4','video/webm']),
  ('avatars', 'avatars', false, 2097152, array['image/jpeg','image/png','image/webp']),
  ('course-files', 'course-files', false, null, null);

create policy "admin fichiers" on storage.objects for all to authenticated
  using (bucket_id in ('media','avatars','course-files') and (select public.is_admin()))
  with check (bucket_id in ('media','avatars','course-files') and (select public.is_admin()));
create policy "avatar lecture" on storage.objects for select to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "avatar envoi" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "fichiers inscrits" on storage.objects for select to authenticated
  using (bucket_id = 'course-files' and public.is_enrolled((storage.foldername(name))[1]));
