begin;

create table public.equipe (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null check (char_length(nome) between 1 and 120)
);

create table public.atendimentos (
  dono uuid not null default auth.uid() references public.equipe(id) on delete restrict,
  numero text not null check (char_length(numero) between 1 and 100),
  cliente text not null check (char_length(cliente) between 1 and 300),
  status text not null check (char_length(status) <= 100),
  conteudo jsonb not null check (jsonb_typeof(conteudo) = 'object' and octet_length(conteudo::text) <= 262144),
  revisao integer not null check (revisao > 0),
  atualizado_em timestamptz not null default now(),
  primary key (dono, numero)
);

alter table public.equipe enable row level security;
alter table public.atendimentos enable row level security;

revoke all on public.equipe, public.atendimentos from anon, authenticated;
grant select on public.equipe to authenticated;
grant select, insert on public.atendimentos to authenticated;
grant update (cliente, status, conteudo, revisao, atualizado_em) on public.atendimentos to authenticated;

create policy equipe_proprio_perfil on public.equipe
  for select to authenticated using (id = (select auth.uid()));

create policy atendimentos_propria_conta on public.atendimentos
  for all to authenticated
  using (dono = (select auth.uid()) and exists (select 1 from public.equipe where id = (select auth.uid())))
  with check (dono = (select auth.uid()) and exists (select 1 from public.equipe where id = (select auth.uid())));

commit;
