-- Lista de espera / preventa (p. ej. Día de la Madre 2027).
-- NO está aplicada. Para activarla: Supabase → SQL Editor → pegar y ejecutar.
-- Mientras no exista la tabla, el formulario de /dia-de-la-madre manda al cliente a WhatsApp con sus datos.

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  campaign text not null,
  name text not null check (char_length(name) between 2 and 80),
  whatsapp text not null check (whatsapp ~ '^[0-9]{10,13}$'),
  city text check (char_length(city) <= 60),
  interest text check (char_length(interest) <= 80),
  consent boolean not null check (consent),
  contacted boolean not null default false
);

alter table public.waitlist enable row level security;

-- Cualquier visitante puede anotarse, pero nadie sin sesión puede leer, cambiar ni borrar la lista.
drop policy if exists "waitlist_insert_public" on public.waitlist;
create policy "waitlist_insert_public" on public.waitlist
  for insert to anon, authenticated
  with check (consent and contacted = false);

-- Solo el correo administrador puede verla (mismo correo que utils/admin.ts).
drop policy if exists "waitlist_select_admin" on public.waitlist;
create policy "waitlist_select_admin" on public.waitlist
  for select to authenticated
  using ((auth.jwt() ->> 'email') = 'kimezu.co@gmail.com');

drop policy if exists "waitlist_update_admin" on public.waitlist;
create policy "waitlist_update_admin" on public.waitlist
  for update to authenticated
  using ((auth.jwt() ->> 'email') = 'kimezu.co@gmail.com');
