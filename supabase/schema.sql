create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  tags text[] not null default '{}',
  image_url text,
  video_url text,
  asset_type text not null default 'photo' check (asset_type in ('photo', 'video')),
  year text not null default '',
  category text not null default 'Photography',
  created_at timestamptz not null default now()
);

alter table public.projects alter column image_url drop not null;

alter table public.projects enable row level security;

create policy "Anyone can view published projects"
on public.projects for select
using (true);

create policy "Authenticated users can create projects"
on public.projects for insert to authenticated
with check (true);

create policy "Authenticated users can update projects"
on public.projects for update to authenticated
using (true) with check (true);

create policy "Authenticated users can delete projects"
on public.projects for delete to authenticated
using (true);

insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do update set public = true;

create policy "Anyone can view portfolio media"
on storage.objects for select
using (bucket_id = 'portfolio-assets');

create policy "Authenticated users can upload portfolio media"
on storage.objects for insert to authenticated
with check (bucket_id = 'portfolio-assets');

create policy "Authenticated users can update portfolio media"
on storage.objects for update to authenticated
using (bucket_id = 'portfolio-assets');

create policy "Authenticated users can delete portfolio media"
on storage.objects for delete to authenticated
using (bucket_id = 'portfolio-assets');
