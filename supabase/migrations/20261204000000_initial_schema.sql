-- AI PM Academy: initial schema
-- Tables: profiles, courses, lessons, lesson_content, enrollments, lesson_progress, ai_messages
-- Every table has row level security (RLS) turned on.

-- ---------------------------------------------------------------------------
-- Profiles: one row per signed-up user, created automatically on signup.
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  role text not null default 'student' check (role in ('student', 'instructor', 'admin')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Courses and lessons. Lesson titles are public (for the syllabus);
-- the lesson body and video live in lesson_content and are gated.
-- ---------------------------------------------------------------------------
create table public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null default '',
  description_md text not null default '',
  level text not null default 'Beginner',
  cover_url text,
  price_cents integer not null default 0 check (price_cents >= 0),
  currency text not null default 'usd',
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  position integer not null,
  title text not null,
  duration_min integer not null default 10,
  is_preview boolean not null default false,
  unique (course_id, position)
);

create table public.lesson_content (
  lesson_id uuid primary key references public.lessons (id) on delete cascade,
  body_md text not null default '',
  video_url text
);

-- ---------------------------------------------------------------------------
-- Enrollments, progress, AI chat messages
-- ---------------------------------------------------------------------------
create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_id uuid not null references public.courses (id) on delete cascade,
  source text not null check (source in ('free', 'stripe', 'admin')),
  stripe_session_id text unique,
  created_at timestamptz not null default now(),
  unique (user_id, course_id)
);

create table public.lesson_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table public.ai_messages (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  mode text not null check (mode in ('tutor', 'interview')),
  lesson_id uuid references public.lessons (id) on delete set null,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

create index ai_messages_user_created_idx on public.ai_messages (user_id, created_at desc);
create index lessons_course_idx on public.lessons (course_id, position);
create index enrollments_user_idx on public.enrollments (user_id);

-- ---------------------------------------------------------------------------
-- Helper functions (security definer so policies can use them without recursion)
-- ---------------------------------------------------------------------------
create or replace function public.is_enrolled(p_course_id uuid)
returns boolean
language sql stable
security definer set search_path = ''
as $$
  select exists (
    select 1 from public.enrollments e
    where e.course_id = p_course_id and e.user_id = (select auth.uid())
  );
$$;

create or replace function public.can_view_lesson(p_lesson_id uuid)
returns boolean
language sql stable
security definer set search_path = ''
as $$
  select exists (
    select 1
    from public.lessons l
    join public.courses c on c.id = l.course_id
    where l.id = p_lesson_id
      and c.is_published
      and (l.is_preview or public.is_enrolled(c.id))
  );
$$;

-- Enroll the signed-in user in a free course. Paid courses are enrolled by the Stripe webhook.
create or replace function public.enroll_free(p_course_id uuid)
returns void
language plpgsql
security definer set search_path = ''
as $$
begin
  if (select auth.uid()) is null then
    raise exception 'Not signed in';
  end if;
  if not exists (
    select 1 from public.courses
    where id = p_course_id and is_published and price_cents = 0
  ) then
    raise exception 'Course is not free';
  end if;
  insert into public.enrollments (user_id, course_id, source)
  values ((select auth.uid()), p_course_id, 'free')
  on conflict (user_id, course_id) do nothing;
end;
$$;

revoke execute on function public.enroll_free(uuid) from anon;

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_content enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.ai_messages enable row level security;

create policy "Users read own profile" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy "Users update own profile" on public.profiles
  for update to authenticated using (id = (select auth.uid()))
  with check (id = (select auth.uid()));
-- Users may change their name but never their own role.
revoke update on public.profiles from authenticated;
grant update (full_name) on public.profiles to authenticated;

create policy "Anyone reads published courses" on public.courses
  for select to anon, authenticated using (is_published);

create policy "Anyone reads lessons of published courses" on public.lessons
  for select to anon, authenticated
  using (exists (select 1 from public.courses c where c.id = course_id and c.is_published));

create policy "Preview or enrolled users read lesson content" on public.lesson_content
  for select to anon, authenticated using (public.can_view_lesson(lesson_id));

create policy "Users read own enrollments" on public.enrollments
  for select to authenticated using (user_id = (select auth.uid()));

create policy "Users read own progress" on public.lesson_progress
  for select to authenticated using (user_id = (select auth.uid()));
create policy "Users add progress on lessons they can view" on public.lesson_progress
  for insert to authenticated
  with check (user_id = (select auth.uid()) and public.can_view_lesson(lesson_id));
create policy "Users remove own progress" on public.lesson_progress
  for delete to authenticated using (user_id = (select auth.uid()));

create policy "Users read own AI messages" on public.ai_messages
  for select to authenticated using (user_id = (select auth.uid()));
create policy "Users add own AI messages" on public.ai_messages
  for insert to authenticated with check (user_id = (select auth.uid()));
