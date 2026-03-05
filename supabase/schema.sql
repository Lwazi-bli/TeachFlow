-- BookForge Studio schema
create extension if not exists "uuid-ossp";

create table if not exists profiles (
  id uuid references auth.users primary key,
  name text,
  avatar_url text,
  subscription_tier text default 'free',
  ink_credits int default 10,
  created_at timestamp default now(),
  settings jsonb default '{}'
);

create table if not exists projects (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade,
  title text not null,
  book_type text,
  page_size text default '6x9',
  orientation text default 'portrait',
  bleed text default '0.125in',
  margins jsonb default '{"inside":0.75, "outside":0.5, "top":0.5, "bottom":0.5}',
  pages jsonb default '[]',
  theme jsonb default '{}',
  versions jsonb default '[]',
  created_at timestamp default now(),
  updated_at timestamp default now()
);

create table if not exists characters (
  id uuid default uuid_generate_v4() primary key,
  project_id uuid references projects(id) on delete cascade,
  name text not null,
  description text,
  species text,
  age text,
  gender text,
  personality jsonb,
  clothing text,
  accessories text,
  style text,
  reference_images jsonb,
  character_dna jsonb,
  expressions jsonb,
  poses jsonb,
  created_at timestamp default now()
);

create table if not exists assets (
  id uuid default uuid_generate_v4() primary key,
  project_id uuid references projects(id) on delete cascade,
  character_id uuid references characters(id) on delete set null,
  type text,
  url text not null,
  prompt text,
  consistency_score float,
  metadata jsonb,
  created_at timestamp default now()
);

alter table profiles enable row level security;
alter table projects enable row level security;
alter table characters enable row level security;
alter table assets enable row level security;

drop policy if exists "Users can read own profile" on profiles;
create policy "Users can read own profile" on profiles
  for select using (auth.uid() = id);

drop policy if exists "Users can update own profile" on profiles;
create policy "Users can update own profile" on profiles
  for update using (auth.uid() = id);

drop policy if exists "Users can CRUD own projects" on projects;
create policy "Users can CRUD own projects" on projects
  for all using (auth.uid() = user_id);

drop policy if exists "Users can CRUD own characters" on characters;
create policy "Users can CRUD own characters" on characters
  for all using (
    auth.uid() in (select user_id from projects where id = project_id)
  );

drop policy if exists "Users can CRUD own assets" on assets;
create policy "Users can CRUD own assets" on assets
  for all using (
    auth.uid() in (select user_id from projects where id = project_id)
  );

-- Database-level free tier enforcement
create or replace function enforce_free_tier_limits()
returns trigger
language plpgsql
as $$
declare
  tier text;
  project_count int;
  page_count int;
begin
  select subscription_tier into tier from profiles where id = new.user_id;
  if tier = 'free' then
    select count(*) into project_count from projects where user_id = new.user_id and id <> coalesce(new.id, '00000000-0000-0000-0000-000000000000'::uuid);
    if project_count >= 1 then
      raise exception 'Free tier allows only one project';
    end if;

    page_count := jsonb_array_length(coalesce(new.pages, '[]'::jsonb));
    if page_count > 50 then
      raise exception 'Free tier allows up to 50 pages';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists projects_free_tier_guard on projects;
create trigger projects_free_tier_guard
before insert or update on projects
for each row execute function enforce_free_tier_limits();
