-- Pega todo esto en Supabase > SQL Editor > Run. Se puede ejecutar más de una vez.
create table if not exists public.tablero (
  user_id     uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  clave       text        not null,   -- 'metas', 'viajes', 'propositos' o 'd:2027-01-31'
  valor       jsonb       not null,
  actualizado timestamptz not null default now(),
  primary key (user_id, clave)
);

alter table public.tablero enable row level security;

revoke all on public.tablero from anon;
grant select, insert, update, delete on public.tablero to authenticated;

-- Cada persona solo ve y cambia lo suyo.
drop policy if exists "solo lo mio" on public.tablero;
create policy "solo lo mio" on public.tablero
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
