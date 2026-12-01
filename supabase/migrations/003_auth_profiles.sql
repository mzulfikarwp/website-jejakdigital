-- 1. Tabel profil pengguna yang terhubung ke auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Profil bisa dibaca pemilik" on public.profiles;
create policy "Profil bisa dibaca pemilik"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "Profil bisa diubah pemilik" on public.profiles;
create policy "Profil bisa diubah pemilik"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 2. Trigger otomatis membuat baris profil saat user baru register
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, auth, pg_temp
as $$
declare
  v_name text;
begin
  v_name := coalesce(
    nullif(trim(new.raw_user_meta_data->>'display_name'), ''),
    split_part(coalesce(new.email, 'Pengguna'), '@', 1)
  );

  insert into public.profiles (id, display_name)
  values (new.id, v_name)
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3. Izinkan user yang login melihat riwayat kuis miliknya sendiri
grant select on public.quiz_attempts to authenticated;

drop policy if exists "Riwayat kuis milik sendiri" on public.quiz_attempts;
create policy "Riwayat kuis milik sendiri"
  on public.quiz_attempts for select
  to authenticated
  using (user_id = auth.uid());