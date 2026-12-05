-- LeadSpark | esquema inicial (Supabase / PostgreSQL) con Row Level Security
-- Ejecutar en: Supabase > SQL Editor

create extension if not exists "pgcrypto";

-- Roles de la aplicacion
create type app_role as enum ('admin', 'sales', 'marketing');
create type lead_status as enum ('nuevo', 'contactado', 'calificado', 'propuesta', 'ganado', 'perdido');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role app_role not null default 'sales',
  created_at timestamptz not null default now()
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text check (phone is null or char_length(phone) between 6 and 25),
  company text check (company is null or char_length(company) <= 120),
  message text check (message is null or char_length(message) <= 1000),
  source text not null default 'web',
  utm_campaign text,
  status lead_status not null default 'nuevo',
  assigned_to uuid references public.profiles(id),
  -- Consentimiento (privacidad): obligatorio y con evidencia
  consent_privacy boolean not null check (consent_privacy is true),
  consent_at timestamptz not null default now(),
  consent_version text not null default 'v1',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index leads_status_idx on public.leads(status);
create index leads_assigned_idx on public.leads(assigned_to);
create index leads_created_idx on public.leads(created_at desc);

create table public.lead_notes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  author uuid not null references public.profiles(id),
  note text not null check (char_length(note) <= 2000),
  created_at timestamptz not null default now()
);

create table public.audit_log (
  id bigint generated always as identity primary key,
  actor uuid,
  action text not null,
  entity text not null,
  entity_id uuid,
  created_at timestamptz not null default now()
);

-- Tabla minima para el keepalive (sin datos personales)
create table public.health_ping (id int primary key default 1, ok boolean not null default true);
insert into public.health_ping (id) values (1) on conflict do nothing;

-- Funcion auxiliar: rol del usuario autenticado
create or replace function public.current_role_app()
returns app_role language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid()
$$;

-- Actualiza updated_at
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
create trigger leads_touch before update on public.leads
  for each row execute function public.touch_updated_at();

-- ===================== RLS =====================
alter table public.profiles enable row level security;
alter table public.leads enable row level security;
alter table public.lead_notes enable row level security;
alter table public.audit_log enable row level security;
alter table public.health_ping enable row level security;

-- health_ping: lectura publica (solo una fila sin datos sensibles)
create policy "ping_read" on public.health_ping for select to anon, authenticated using (true);

-- leads: el publico SOLO puede insertar (no leer, no editar, no borrar)
create policy "leads_insert_public" on public.leads
  for insert to anon with check (consent_privacy is true and status = 'nuevo' and assigned_to is null);

-- leads: personal autenticado
create policy "leads_select_staff" on public.leads for select to authenticated
  using (
    public.current_role_app() in ('admin', 'marketing')
    or (public.current_role_app() = 'sales' and (assigned_to = auth.uid() or assigned_to is null))
  );
create policy "leads_update_staff" on public.leads for update to authenticated
  using (
    public.current_role_app() = 'admin'
    or (public.current_role_app() = 'sales' and assigned_to = auth.uid())
  );
create policy "leads_delete_admin" on public.leads for delete to authenticated
  using (public.current_role_app() = 'admin');

-- notas: solo quien puede ver el lead
create policy "notes_staff" on public.lead_notes for all to authenticated
  using (exists (select 1 from public.leads l where l.id = lead_id))
  with check (author = auth.uid());

-- perfiles: cada usuario ve el suyo; admin ve todos
create policy "profiles_self" on public.profiles for select to authenticated
  using (id = auth.uid() or public.current_role_app() = 'admin');

-- auditoria: solo admin lee; nadie edita desde el cliente
create policy "audit_admin_read" on public.audit_log for select to authenticated
  using (public.current_role_app() = 'admin');
