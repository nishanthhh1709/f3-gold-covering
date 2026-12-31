-- F3 Gold Covering — Supabase Schema & Row Level Security (RLS)
-- Already applied on your project; kept here as version-controlled backup.

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz default now()
);

alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$;

create table if not exists public.products (
  id text primary key,
  title text not null,
  category text not null,
  price integer not null check (price > 0),
  mrp integer not null check (mrp >= price),
  stock integer not null default 10 check (stock >= 0),
  badge text default '',
  is_new_arrival boolean not null default false,
  image text default '',
  default_tone text default 'yellow',
  rating numeric(2,1) default 4.8,
  reviews integer default 0,
  description text default '',
  created_at timestamptz default now()
);

alter table public.products enable row level security;

create table if not exists public.orders (
  id text primary key default ('F3-' || lpad((floor(random() * 9000) + 1000)::text, 4, '0')),
  customer_name text not null,
  phone text not null,
  city text default '',
  address text default '',
  items jsonb not null,
  total_amount integer not null check (total_amount >= 0),
  status text not null default 'Pending'
    check (status in ('Pending','Confirmed','Shipped','Delivered','Cancelled')),
  source text not null default 'Website',
  notes text default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.orders enable row level security;

create table if not exists public.subscribers (
  id bigserial primary key,
  contact text unique not null,
  created_at timestamptz default now()
);

alter table public.subscribers enable row level security;
