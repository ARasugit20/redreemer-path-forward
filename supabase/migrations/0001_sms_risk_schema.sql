-- Redreemer path-forward: minimal SMS + risk classification schema

create extension if not exists "pgcrypto";

-- Clients identified by phone number (E.164 from Twilio)
create table public.clients (
  id uuid primary key default gen_random_uuid(),
  phone_number text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint clients_phone_number_unique unique (phone_number)
);

create index idx_clients_phone_number on public.clients (phone_number);

-- Inbound/outbound SMS records
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients (id) on delete cascade,
  direction text not null,
  body text not null default '',
  twilio_message_sid text,
  received_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  constraint messages_direction_check check (direction in ('inbound', 'outbound')),
  constraint messages_twilio_sid_unique unique (twilio_message_sid)
);

create index idx_messages_client_id on public.messages (client_id);
create index idx_messages_received_at on public.messages (received_at desc);

-- Audit log for classifier output (future eval evidence)
create table public.risk_flags (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.messages (id) on delete cascade,
  input_text text not null,
  risk_score integer not null,
  matched_signals text[] not null default '{}',
  model text not null,
  created_at timestamptz not null default now(),
  constraint risk_flags_score_range check (risk_score >= 0 and risk_score <= 100)
);

create index idx_risk_flags_message_id on public.risk_flags (message_id);
create index idx_risk_flags_created_at on public.risk_flags (created_at desc);

-- Keep clients.updated_at fresh on write
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger clients_set_updated_at
  before update on public.clients
  for each row
  execute function public.set_updated_at();

-- RLS enabled; Edge Function uses service role (bypasses RLS). No anon policies.
alter table public.clients enable row level security;
alter table public.messages enable row level security;
alter table public.risk_flags enable row level security;
