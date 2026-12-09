-- Jalankan script ini di SQL Editor Supabase (Gratis) untuk mengaktifkan Cloud Database Esahuda
create table if not exists public.guestbook_messages (
  id bigint generated always as identity primary key,
  name text not null,
  tag text not null,
  message text not null,
  likes integer default 1,
  created_at timestamptz default now()
);

create table if not exists public.newsletter_subscribers (
  id bigint generated always as identity primary key,
  email text unique not null,
  created_at timestamptz default now()
);

alter table public.guestbook_messages enable row level security;
alter table public.newsletter_subscribers enable row level security;

create policy "Public read guestbook" on public.guestbook_messages for select using (true);
create policy "Public insert guestbook" on public.guestbook_messages for insert with check (true);
create policy "Public insert newsletter" on public.newsletter_subscribers for insert with check (true);
