-- Dream Drawer v7 launch schema. Run in Supabase SQL Editor.

create table if not exists public.user_states (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_states enable row level security;
revoke all on public.user_states from anon, authenticated;
grant select, insert, update, delete on public.user_states to authenticated;

create policy "Users read their own Dream Drawer"
on public.user_states for select to authenticated
using ((select auth.uid()) = user_id);

create policy "Users create their own Dream Drawer"
on public.user_states for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users update their own Dream Drawer"
on public.user_states for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users delete their own Dream Drawer"
on public.user_states for delete to authenticated
using ((select auth.uid()) = user_id);

create table if not exists public.events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  event_name text not null check (char_length(event_name) between 1 and 80),
  properties jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.events enable row level security;
revoke all on public.events from anon, authenticated;
grant insert on public.events to authenticated;

create policy "Users add their own consented events"
on public.events for insert to authenticated
with check ((select auth.uid()) = user_id);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', false, 5242880, array['image/webp','image/jpeg','image/png'])
on conflict (id) do update set public = false;

create policy "Users read their own product images"
on storage.objects for select to authenticated
using (bucket_id = 'product-images' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Users upload their own product images"
on storage.objects for insert to authenticated
with check (bucket_id = 'product-images' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Users update their own product images"
on storage.objects for update to authenticated
using (bucket_id = 'product-images' and (storage.foldername(name))[1] = (select auth.uid())::text)
with check (bucket_id = 'product-images' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Users delete their own product images"
on storage.objects for delete to authenticated
using (bucket_id = 'product-images' and (storage.foldername(name))[1] = (select auth.uid())::text);
